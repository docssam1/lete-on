// node --test science-lab/report-model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { TEMPLATES, FORMS, formTemplate, prefill, chartData, withMean, locate, segments, emptyReport, validReport, textKeys, obsKey, treeNode, splitTree, syncTree, treeAt, treeLeaves, treeIssues, unsplitTree, tableTouched } from './report-model.js';
import { reportCfg, REPORTS, primaryContest } from './data/reports.js';
import { UNITS, LEVEL_OF, LEVELS, CONTESTS, CONTEST_OF, contestsOf } from './data/curriculum.js';
import { TECHNIQUES, SCENES, WORKS } from './data/invent-gallery.js';
import { OBSERVE_SETS } from './data/observe-sets.js';
import { SAMPLES } from './data/observe-samples.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

test('양식: 과학탐구 초등 9칸·중등 11칸, 대회 양식 6개 모두 결과 표 칸(result) 하나와 점검 4개 이상', () => {
  assert.equal(TEMPLATES.elem.cells.length, 9); assert.equal(TEMPLATES.mid.cells.length, 11);
  for (const [ct, byLevel] of Object.entries(FORMS)) for (const [lv, t] of Object.entries(byLevel)) {
    const tables = t.cells.filter((c) => c.kind === 'table'); assert.equal(tables.length, 1, `${ct}.${lv}`); assert.equal(tables[0].key, 'result', `${ct}.${lv}`);
    assert.ok(t.checks.length >= 4, `${ct}.${lv}`); assert.equal(new Set(t.cells.map((c) => c.key)).size, t.cells.length, `${ct}.${lv} 칸 key 중복`);
    assert.ok(t.cells.length <= (lv === 'elem' ? 10 : 12), `${ct}.${lv} 칸이 너무 많다`);
    if (lv === 'mid') assert.ok(t.cells.length >= byLevel.elem.cells.length - 1, `${ct}: 중등이 초등보다 칸이 적다`);
  }
  assert.equal(formTemplate('nope', 'elem'), TEMPLATES.elem);
});
test('대회: 15실험 모두 대회가 하나 이상, 대회마다 실험이 있다', () => {
  for (const u of UNITS) { const cs = contestsOf(u); assert.ok(cs.length && cs.every(Boolean), u.id); }
  for (const c of CONTESTS) assert.ok(UNITS.some((u) => contestsOf(u).includes(c)), c.id);
  for (const [id, list] of Object.entries(CONTEST_OF)) for (const c of list) assert.ok(FORMS[c], `${id}: ${c}`);
  assert.equal(primaryContest('seed'), 'inquiry'); assert.equal(primaryContest('spider'), 'nature'); assert.equal(primaryContest('top'), 'invent');
});
test('자연관찰 양식: 대회 과제 유형(관찰그림·분류 나무·벤 다이어그램)이 초등·중등 모두에 있다', () => {
  for (const lv of ['elem', 'mid']) { const kinds = FORMS.nature[lv].cells.map((c) => c.kind); for (const k of ['obs', 'tree', 'venn', 'table']) assert.ok(kinds.includes(k), `${lv}: ${k}`); }
  const T = FORMS.nature.mid, keys = textKeys(T, { __obs: 3 });
  assert.ok(keys.includes('sheet.0') && keys.includes('sheet.2') && !keys.includes('sheet.3'), '관찰그림 칸은 대상 수만큼');
  assert.ok(['venn.a', 'venn.both', 'venn.b'].every((k) => keys.includes(k)), '벤 세 구역');
  assert.ok(keys.includes('classify'), '분류 나무 칸에도 기준 설명 글');
  assert.ok(!keys.includes('result'), '표 칸은 글 칸이 아니다');
  assert.equal(obsKey('sheet', 2, 'label'), 'sheet.2.label');
});
test('발명 양식: 내 생각(gate) 칸이 수상작 갤러리 칸보다 앞에 있다', () => {
  for (const lv of ['elem', 'mid']) { const cs = FORMS.invent[lv].cells, g = cs.findIndex((c) => c.gate), y = cs.findIndex((c) => c.gallery); assert.ok(g >= 0 && y > g, lv); }
  const ids = new Set(TECHNIQUES.map((t) => t.id)), scenes = new Set(SCENES.map((t) => t.id));
  for (const w of WORKS) { assert.ok(w.name && w.problem && w.idea && w.award, JSON.stringify(w).slice(0, 60)); assert.ok(w.tech.length && w.tech.every((t) => ids.has(t)), w.name); assert.ok(scenes.has(w.scene), w.name); assert.ok(['elem', 'mid'].includes(w.level), w.name); }
});
test('분류 나무: 갈래 나누기·칩 옮기기·대상 바뀜·점검', () => {
  const r = treeNode(['①', '②', '③', '④']);
  assert.deepEqual(treeIssues(r).map((x) => x.kind), ['open']);
  splitTree(r, ['①', '③']); assert.deepEqual(r.yes.items, ['①', '③']); assert.deepEqual(r.no.items, ['②', '④']);
  assert.deepEqual(treeIssues(r).map((x) => x.kind).sort(), ['noq', 'open', 'open']);
  r.q = '잎이 물 위에 뜨나요?'; splitTree(r.yes, ['①']); r.yes.q = '잎에 갈라진 틈이 있나요?';
  assert.equal(treeAt(r, 'r.y.y').items[0], '①'); assert.deepEqual(treeAt(r, 'r.y.n').items, ['③']);
  splitTree(r, ['①', '③', '②']); assert.deepEqual(r.no.items, ['④']); assert.deepEqual(r.yes.yes.items, ['①'], '아래 갈래는 유지');
  assert.deepEqual(r.yes.no.items, ['②', '③'], '새로 온 것은 그렇지 않다 쪽(순서는 처음 목록 순)');
  syncTree(r, ['①', '②', '④', '⑤']); assert.deepEqual(treeLeaves(r).flat().sort(), ['①', '②', '④', '⑤'], '없어진 것은 빠지고 새 것은 남는다');
  splitTree(r.no, []); assert.ok(treeIssues(r).some((x) => x.kind === 'empty'));
  unsplitTree(r.no); r.no.items.length === 1 || assert.ok(treeIssues(r).some((x) => x.kind === 'open'));
});
test('15실험 전부 초등 또는 중등으로 분류되고, 설정이 있는 실험은 분류와 같다', () => {
  for (const u of UNITS) assert.ok(LEVELS.some((l) => l.id === LEVEL_OF[u.id]), u.id);
  for (const [id, r] of Object.entries(REPORTS)) if (UNITS.some((u) => u.id === id)) assert.equal(r.level, LEVEL_OF[id], id);
  assert.equal(LEVEL_OF.seed, 'elem'); assert.equal(LEVEL_OF.hotwater, 'mid');
});
test('미리 채우기: 탐구 문제·변인·준비물·순서가 실험 자료에서 들어가고 수준에 따라 변인 이름이 다르다', () => {
  const seed = UNITS.find((u) => u.id === 'seed'), hot = UNITS.find((u) => u.id === 'hotwater');
  const e = prefill(seed, reportCfg('seed'), 'elem'), m = prefill(hot, reportCfg('hotwater'), 'mid');
  assert.match(e.question, /싹튼 개수/); assert.match(e.vars, /^바꿀 것: /); assert.match(e.steps, /^1\. /); assert.ok(!e.method);
  assert.match(m.question, /얼 때까지/); assert.match(m.vars, /독립 변인/); assert.match(m.method, /^1\. /); assert.ok(!m.steps);
});
test('가이드·질문: 공통 문구에 실험 문구가 더해지고, 모든 대회 양식의 글 칸마다 가이드·질문이 하나 이상', () => {
  const c = reportCfg('seed'); assert.ok(c.guide.predict.length >= 2); assert.ok(c.asks.learned.some((q) => q.includes('60℃')));
  const d = reportCfg('bubble'); assert.equal(d.level, 'elem'); assert.ok(d.guide.motive.length >= 1);   // 설정 없는 실험도 공통은 있다
  for (const [ct, byLevel] of Object.entries(FORMS)) for (const [lv, t] of Object.entries(byLevel)) {
    const cfg = reportCfg('bubble', lv, ct);
    for (const cell of t.cells.filter((x) => x.ask && x.kind !== 'table')) { assert.ok(cfg.guide[cell.key]?.length, `${ct}.${lv}.${cell.key} 가이드`); assert.ok(cfg.asks[cell.key]?.length, `${ct}.${lv}.${cell.key} 질문`); }
  }
  const n = reportCfg('bubble', 'elem', 'nature'); assert.equal(n.contest, 'nature'); assert.deepEqual(n.table.columns.slice(0, 2), ['번호', '이름(모르면 생김새)'], '기본 대회가 아니고 by 설정도 없으면 그 대회 기본 표');
  assert.equal(reportCfg('seed', 'elem', 'nature').table.columns[1], '3일', 'by.nature가 있으면 그 표');
  assert.equal(reportCfg('seed', 'elem', 'inquiry').table.rows[0], '4℃');
});
test('미리 채우기: 자연관찰 연습은 대상 수만큼 이름표(물풀 8종), 발명은 불편함 칸', () => {
  const ob = { id: 'observe-water', title: 'x', activity: { materials: ['자'], steps: ['본다'] } };
  const p = prefill(ob, reportCfg('observe-water', 'mid', 'nature'), 'mid', 'nature');
  assert.equal(p.__obs, 8); assert.equal(p['sheet.0.label'], '①'); assert.match(p.target, /연못/);
  const top = UNITS.find((u) => u.id === 'top'), q = prefill(top, { ...reportCfg('top', 'elem', 'invent'), problem: '팽이가 금방 멈춘다' }, 'elem', 'invent');
  assert.equal(q.motive, '팽이가 금방 멈춘다'); assert.match(q.steps, /^1\. /);
  assert.ok(!tableTouched({ columns: ['a', 'b'], rows: [['4℃', ''], ['', '']] })); assert.ok(tableTouched({ columns: ['a', 'b'], rows: [['4℃', '3']] }));
});
test('표 → 그래프: 숫자 열이 여럿이면 꺾은선, 하나면 막대. 평균 열은 회차 열에서 계산', () => {
  const t = { columns: ['물의 온도', '3일', '5일', '7일'], rows: [['4℃', '2', '6', '8'], ['60℃', '0', '1', '1'], ['', '', '', '']] };
  const c = chartData(t); assert.equal(c.type, 'line'); assert.deepEqual(c.x, ['3일', '5일', '7일']); assert.equal(c.series.length, 2); assert.equal(c.max, 8);
  const b = chartData({ columns: ['조건', '시간(분)'], rows: [['맹물', '38'], ['소금물', '52']] }); assert.equal(b.type, 'bar');
  assert.equal(chartData({ columns: ['조건', '1회'], rows: [['', '']] }), null);
  const m = withMean({ columns: ['조건', '1회', '2회', '3회'], rows: [['맹물', '38', '41', '52']] });
  assert.deepEqual(m.columns, ['조건', '1회', '2회', '3회', '평균']); assert.equal(m.rows[0][4], '43.7');
  assert.deepEqual(withMean(m).columns, m.columns, '두 번 불러도 평균 열이 하나');
});
test('첨삭 닻: 위 글이 바뀌어 밀려도 같은 낱말을 다시 잡고, 지워지면 lost로 간다', () => {
  const m = { id: 'a', cell: 'learned', s: 10, e: 13, t: '않았다', kind: 'fix', text: '않았다' };
  assert.deepEqual(locate('씨앗이 거의 않았다 싹트지', m) ? locate('씨앗이 거의 않았다 싹트지', m) : null, [7, 10]);
  const v2 = '새 문장을 앞에 넣었다. 씨앗이 거의 않았다 싹트지';
  const r = segments(v2, [m, { id: 'b', cell: 'learned', s: 0, e: 3, t: '없는글', kind: 'hl' }]);
  assert.equal(r.lost.length, 1); assert.ok(r.parts.some((p) => p.text === '않았다' && p.marks.length === 1));
  assert.equal(r.parts.map((p) => p.text).join(''), v2, '조각을 이으면 원문');
});
test('빈 보고서는 형식 검사를 통과하고, 깨진 것은 거른다', () => {
  const seed = UNITS.find((u) => u.id === 'seed'), r = emptyReport(seed, reportCfg('seed'), 'elem');
  assert.ok(validReport(r)); assert.equal(r.table.rows.length, 4); assert.equal(r.table.rows[0][0], '4℃');
  assert.ok(!validReport({ ...r, level: 'high' })); assert.ok(!validReport({ ...r, marks: 'x' }));
  assert.equal(r.contest, 'inquiry'); assert.ok(!validReport({ ...r, contest: 'sports' })); const old = { ...r }; delete old.contest; assert.ok(validReport(old), '대회 구분 전 보고서도 읽는다');
});

test('15실험 전부 보고서 설정(탐구 문제 또는 불편함·결과 표)이 있고, 두 번째 대회 설정(by)도 양식이 맞는다', () => {
  for (const u of UNITS) {
    const r = REPORTS[u.id]; assert.ok(r, u.id); assert.ok(r.table?.columns?.length >= 2 && r.table.rows.length >= 2, `${u.id} 표`);
    const ct = primaryContest(u.id); assert.ok(ct === 'nature' ? r.target && r.obs?.length : ct === 'invent' ? r.problem : r.question, `${u.id} 미리 채울 글(${ct})`);
    for (const [c2, b] of Object.entries(r.by || {})) { assert.ok(CONTEST_OF[u.id].includes(c2), `${u.id}.by.${c2}는 그 실험의 대회가 아니다`); assert.ok(c2 === 'inquiry' ? b.question : c2 === 'nature' ? b.target : b.problem, `${u.id}.by.${c2}`); }
  }
  const t = reportCfg('top', 'elem', 'inquiry'); assert.match(t.question, /지름/); assert.equal(t.table.rows[0], '4 cm'); assert.equal(reportCfg('top', 'elem', 'invent').table.rows[0], '기존 팽이');
  const s = reportCfg('seed', 'elem', 'nature'); assert.equal(s.obs.length, 4); assert.ok(!s.question, '자연관찰 양식에는 탐구 문제가 안 간다');
});
test('자연관찰 연습 세트: 보고서 설정·대회·표본 모듈이 갖춰져 있고, 빼는 칸은 양식에 있는 칸이다', () => {
  assert.equal(OBSERVE_SETS.length, 13);
  for (const S of OBSERVE_SETS) {
    assert.equal(S.unit.id, S.id); assert.ok(REPORTS[S.id]?.obs?.length, `${S.id} 설정`); assert.deepEqual(CONTEST_OF[S.id], ['nature'], S.id);
    assert.ok(['elem', 'mid'].includes(S.level) && REPORTS[S.id].level === S.level, `${S.id} 수준`);
    assert.ok(S.mod.SPECIMENS.length >= 3 && S.mod.VIEWS.angle && typeof S.mod.mountSpecimen === 'function' && S.mod.TOOLS.length, `${S.id} 표본 모듈`);
    assert.equal(REPORTS[S.id].obs.length, S.mod.SPECIMENS.length, `${S.id}: 이름표 수 = 표본 수`);
    const keys = FORMS.nature[S.level].cells.map((c) => c.key); for (const k of S.unit.reportSkip) assert.ok(keys.includes(k), `${S.id} skip ${k}`);
    for (const k of Object.keys(S.unit.reportPatch || {})) assert.ok(keys.includes(k) && !S.unit.reportSkip.includes(k), `${S.id} patch ${k}`);
    if (S.unit.reportOrder) assert.deepEqual(S.unit.reportOrder.slice().sort(), keys.filter((k) => !S.unit.reportSkip.includes(k)).sort(), `${S.id} 칸 순서는 양식의 칸을 모두 한 번씩`);
    const tb = reportCfg(S.id, S.level, 'nature').table; assert.ok(tb.columns.length >= 2 && tb.rows.length >= 3, `${S.id} 표`);
    assert.ok(S.steps.length >= 5 && S.lead.length > 30);
  }
});

test('새 세트(잎 재기·강낭콩·곰팡이): 잰 값이 그림과 맞고, 비율로만 갈리며, 날이 갈수록 줄지 않는다', async () => {
  const lk = await import('./scenes/specimens-leafkey.js'), gr = await import('./scenes/specimens-grow.js'), md = await import('./scenes/specimens-mold.js');
  const specs = lk.SPECIMENS.map((f) => f()), range = (sp, k) => { const v = sp.leaves.map((l) => l[k]); return [Math.min(...v), Math.max(...v)]; };
  const [c, z] = [specs[2], specs[3]];
  assert.ok(range(c, 'L')[0] < range(z, 'L')[1], '③·④ 길이는 겹친다(길이 하나로는 못 나눈다)');
  assert.ok(range(c, 'r')[1] < 2.0 && range(z, 'r')[0] > 2.0, '③·④ 길이÷폭은 2.0을 사이에 두고 갈린다');
  assert.ok(range(specs[0], 'r')[1] < 2.2 && range(specs[1], 'r')[0] > 2.2, '①·② 작은잎 길이÷폭은 2.2를 사이에 두고 갈린다');
  assert.ok(range(specs[0], 'count')[1] >= range(specs[1], 'count')[0], '①·② 작은잎 수는 겹친다');
  for (const s of gr._specs) for (const k of ['H', 'leaves', 'stem']) assert.ok(s[k].every((v, i) => !i || v >= s[k][i - 1]), `${s.id} ${k}는 줄지 않는다`);
  const H = (id) => gr._specs.find((s) => s.id === id).H.at(-1); assert.ok(H('bean-shade') > H('bean-sun') && H('bean-sun') > H('bean-dry'), '그늘이 가장 크게 웃자라고 물 적은 화분이 가장 작다');
  for (const f of md.SPECIMENS) { const s = f(), v = md.DAYS.map((d) => md.coverage(s, d).pct); assert.ok(v.every((x, i) => !i || x >= v[i - 1]) && v[0] === 0 && v.at(-1) > 50 && v.at(-1) <= 100, `${s.id} 덮은 넓이 ${v}`); }
  const { SAMPLES: X } = await import('./data/observe-samples.js'); assert.deepEqual(X['observe-mold'].table.map((r) => r.slice(1).map(Number)), md.SPECIMENS.map((f) => md.DAYS.map((d) => md.coverage(f(), d).pct)), '곰팡이 예시 표 = 그림에서 센 값');
  assert.deepEqual(X['observe-grow'].table.map((r) => r.slice(1).map(Number)), gr._specs.map((s) => s.H.slice(1)), '강낭콩 예시 표 = 표본의 키');
});

test('예시 보고서: 세트마다 있고, 관찰그림 수 = 표본 수, 그림은 그릴 수 있는 선 조각이 충분하며 NaN이 없다, 분류 나무가 끝까지 나뉜다', () => {
  const leaves = (n) => (n.yes ? [...leaves(n.yes), ...leaves(n.no)] : [n.items]);
  for (const S of OBSERVE_SETS) {
    const X = SAMPLES[S.id]; assert.ok(X, S.id); assert.equal(X.obs.length, S.mod.SPECIMENS.length, `${S.id} 관찰그림 수`);
    for (const o of X.obs) { const svg = o.draw(); assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'), o.label); assert.ok(!/NaN|undefined/.test(svg), `${S.id} ${o.label} 좌표`); assert.ok((svg.match(/class="dz"/g) || []).length >= 8, `${S.id} ${o.label} 선 조각`); assert.ok((svg.match(/class="dz-t"/g) || []).length >= 3, `${S.id} ${o.label} 이름표`); assert.ok(/\[본 것\]|\[관찰한 사실\]/.test(o.text) && /추정/.test(o.text), `${S.id} ${o.label} 글: 사실과 추정`); }
    const skip = S.unit.reportSkip;
    if (!skip.includes('classify')) { assert.ok(X.tree && X.classify, `${S.id} 분류 나무`); const lv = leaves(X.tree); assert.ok(lv.every((l) => l.length === 1), `${S.id} 분류 나무 끝까지`); assert.deepEqual(lv.flat().sort(), X.tree.items.slice().sort(), `${S.id} 분류 나무 대상`); }
    if (!skip.includes('adapt')) assert.ok(X.adapt, `${S.id} 유리한 점`); if (!skip.includes('env') && S.level === 'elem') assert.ok(X.env, `${S.id} 비교 칸`);
    for (const e of X.extra || []) { assert.ok(e.title && e.text, `${S.id} 추가 칸`); if (e.draw) assert.ok(!/NaN|undefined/.test(e.draw()), `${S.id} ${e.title} 그림`); }
    for (const r of X.table) assert.equal(r.length, reportCfg(S.id, S.level, 'nature').table.columns.length, `${S.id} 예시 표 칸 수`);
    for (const k of ['a', 'both', 'b', 'la', 'lb']) assert.ok(X.venn[k], `${S.id} 벤 ${k}`);
    assert.ok(X.target && X.next && X.table.length >= 3 && X.who.name, S.id);
    if (S.id === 'observe-insects') { assert.ok(X.env.includes('방법'), '두 장소 비교에 확인 방법'); assert.ok(X.adaptDraw().includes('<svg')); }
  }
});

test('한 줄 코드 뒤에 // 주석을 붙여 줄 나머지가 주석이 된 곳이 없다(세 번 겪은 사고)', () => {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const files = ['observe.js', 'observe-sample.js', 'report.js', 'sketch.js', 'app.js', 'invent.js', 'contest.js', ...fs.readdirSync(path.join(dir, 'scenes')).filter((f) => /^(_|specimens-|invent-)/.test(f)).map((f) => 'scenes/' + f), ...fs.readdirSync(path.join(dir, 'data')).filter((f) => /^(observe|pencil|reports|invent|curriculum)/.test(f)).map((f) => 'data/' + f)];
  const bad = [];
  // 네 번째 사고(곰팡이 색이 검게): 주석 뒤에 `col[i * 3] = …`가 있었는데 옛 꼴은 이걸 못 잡았다
  for (const f of files) fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, i) => { const k = line.indexOf('// '); if (k < 0 || /https?:\/\//.test(line)) return; const tail = line.slice(k + 3); if ((/[;{}]\s*(const|let|var|if|else|for|return|[A-Za-z_$][\w$]*\s*[(.=])/.test(tail) || /[)\s][A-Za-z_$][\w$]*(\[[^\]]*\])+\s*=[^=]/.test(tail) || /;\s*[A-Za-z_$]/.test(tail)) && !/^\s*\/\//.test(line)) bad.push(`${f}:${i + 1}`); });
  assert.deepEqual(bad, []);
});

test('대회 폴더: 대회마다 안내가 있고, 연습 세트 고리가 실제 세트를 가리키며, 「확인 못 함」을 지어내지 않게 근거가 붙어 있다', async () => {
  const { CONTESTS } = await import('./data/curriculum.js');
  const { CONTEST_GUIDE: G } = await import('./data/contests.js');
  const ids = new Set(OBSERVE_SETS.map((s) => s.id));
  for (const c of CONTESTS) {
    const g = G[c.id]; assert.ok(g, c.id);
    for (const k of ['icon', 'color', 'lead']) assert.ok(g[k], `${c.id} ${k}`);
    for (const k of ['names', 'facts', 'day', 'cautions', 'train', 'src']) assert.ok(Array.isArray(g[k]) && g[k].length, `${c.id} ${k}`);
    assert.ok(g.judge.src && g.judge.rows.length >= 3 && g.judge.rows.every((r) => r.length === 3), `${c.id} 심사`);
    for (const [, set] of g.tasks?.rows || []) if (set) assert.ok(ids.has(set), `${c.id} 과제 → ${set}`);
    assert.ok(g.cautions.some((t) => /요강/.test(t)), `${c.id} 그해 요강 확인 안내`);
  }
});

test('해변 세트: 예시 보고서 표·환경 값이 표본 모듈(PLACES)과 같고, 줄·층·바퀴 수가 모형과 맞는다', async () => {
  const bc = await import('./scenes/specimens-beach.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-beach');
  S.table.forEach((row, i) => { assert.equal(row[2], String(bc.PLACES.A.count[i]), `${row[0]} A`); assert.equal(row[3], String(bc.PLACES.B.count[i]), `${row[0]} B`); });
  for (const k of ['temp', 'poke', 'grain']) for (const P of [bc.PLACES.A, bc.PLACES.B]) assert.ok(S.env.includes(String(P[k])), `env ${P.id}.${k}`);
  assert.ok(bc.PLACES.A.poke < bc.PLACES.B.poke && bc.PLACES.A.temp < bc.PLACES.B.temp && bc.PLACES.A.grain > bc.PLACES.B.grain, '젖은 모래가 더 단단하고 차갑고 굵다(예시 글의 비교와 같은 방향)');
  const specs = bc.SPECIMENS.map((f) => f());
  assert.deepEqual(specs.map((s) => s.cm), [4, 6, 7, 2.5]);
  assert.match(S.obs[0].text, /굵은 줄이 4개/); assert.match(S.obs[1].text, /20개/); assert.match(S.obs[2].text, /5겹/); assert.match(S.obs[3].text, /5바퀴/);
});

test('잠자리 세트: 예시 보고서 표·온도가 표본 모듈(PLACES)과 같고, 유충과 허물을 견준 수가 글과 맞는다', async () => {
  const df = await import('./scenes/specimens-dragonfly.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-dragonfly');
  S.table.forEach((row, i) => { assert.equal(row[2], String(df.PLACES.A.count[i]), `${row[0]} A`); assert.equal(row[3], String(df.PLACES.B.count[i]), `${row[0]} B`); });
  for (const P of [df.PLACES.A, df.PLACES.B]) assert.ok(S.env.includes(`${P.temp}℃`), `env ${P.id}.temp`);
  assert.ok(df.PLACES.A.temp < df.PLACES.B.temp, '물속이 공기보다 시원하다(예시 글의 비교와 같은 방향)');
  assert.deepEqual(df.PLACES.A.count.slice(2), [0, 0], '허물·잠자리는 물속에서 나오지 않는다');
  assert.deepEqual(df.PLACES.B.count.slice(0, 2), [0, 0], '유충은 갈대에서 나오지 않는다');
  const specs = df.SPECIMENS.map((f) => f());
  assert.deepEqual(specs.map((s) => s.cm), [2.5, 2.2, 2.5, 4.5]);
  assert.match(S.obs[0].text, /약 2\.5 cm/); assert.match(S.obs[2].text, /약 2\.5 cm/); assert.match(S.obs[3].text, /약 4\.5 cm/);
  assert.match(S.extra[0].text, /\[가설\]/);
});

test('줄기 세트: 예시 보고서 표·글의 굵기·껍질·둥근 줄 수가 표본 모듈(MEAS)과 같고, 나무 둥근 줄의 폭을 더하면 자른 면 반지름이 된다', async () => {
  const st = await import('./scenes/specimens-stems.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-stems');
  const ids = ['bark', 'smooth', 'square', 'hollow'];
  S.table.forEach((row, i) => { const M = st.MEAS[ids[i]]; assert.equal(row[1], M.kind, `${row[0]} 나무/풀`); assert.equal(row[2], `${M.d} cm`, `${row[0]} 굵기`); assert.equal(row[5] === '없음', M.rings.length === 0, `${row[0]} 둥근 줄`); if (M.rings.length) assert.ok(row[5].startsWith(`${M.rings.length}개`)); });
  for (const id of ['bark', 'smooth']) { const M = st.MEAS[id], sum = M.pith + M.rings.reduce((a, b) => a + b, 0) + M.barkMm; assert.ok(Math.abs(sum - M.d * 5) < 1e-9, `${id}: 심 + 둥근 줄 + 껍질 = 반지름(mm)`); }
  assert.ok(st.MEAS.smooth.rings.every((w, i, a) => i === 0 || w <= a[i - 1]), '②는 안쪽 줄 사이가 넓고 바깥이 좁다');
  assert.ok(st.MEAS.hollow.hollow && !st.MEAS.square.hollow);
  const specs = st.SPECIMENS.map((f) => f());
  assert.deepEqual(specs.map((s) => s.cm), ids.map((id) => st.MEAS[id].len));
  ids.forEach((id, i) => { const M = st.MEAS[id]; assert.ok(S.obs[i].text.includes(`굵기 ${M.d} cm`), `obs ${i} 굵기`); if (M.rings.length) assert.ok(S.obs[i].text.includes(`둥근 줄이 ${M.rings.length}개`), `obs ${i} 둥근 줄`); });
  assert.equal(S.tree.yes.items.join(), '①,②', '첫 기준(둥근 줄)으로 나무와 풀이 갈린다');
});

test('덩굴식물 세트: 예시 보고서 표의 물방울·휘는 정도가 표본 모듈(TRAITS)과 같고, 감는 방향이 ①과 ④에서 반대다', async () => {
  const vn = await import('./scenes/specimens-vines.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-vines');
  const ids = ['twine', 'tendril', 'pad', 'hook', 'leaftip'];
  assert.equal(S.table.length, ids.length);
  S.table.forEach((row, i) => { const T = vn.TRAITS[ids[i]]; assert.equal(row[4], T.water === 'bead' ? '맺힘' : '퍼짐', `${row[0]} 물방울`); assert.equal(row[5], vn.FLEX_NAME[T.flex].slice(2), `${row[0]} 휘는 정도`); assert.ok(T.flex >= 1 && T.flex <= 4); });
  ids.forEach((id, i) => { assert.ok(S.obs[i].text.includes(vn.FLEX_NAME[vn.TRAITS[id].flex]), `obs ${i} 휘는 정도`); assert.ok(S.obs[i].text.includes(vn.TRAITS[id].water === 'bead' ? '맺혔' : '퍼졌'), `obs ${i} 물방울`); });
  const specs = vn.SPECIMENS.map((f) => f());
  specs.forEach((sp) => { assert.ok(sp.notes.bend.includes(vn.FLEX_NAME[vn.TRAITS[sp.id].flex]), `${sp.no} 휘기 알림`); assert.equal(sp.notes.drop.includes('맺혔'), vn.TRAITS[sp.id].water === 'bead', `${sp.no} 물방울 알림`); });
  assert.match(vn.TRAITS.twine.climb, /시계 반대/); assert.match(vn.TRAITS.hook.climb, /시계 방향/);
  assert.match(S.obs[0].text, /시계 반대 방향/); assert.match(S.obs[3].text, /시계 방향/);
  const bead = ids.filter((id) => vn.TRAITS[id].water === 'bead').map((id) => '①②③④⑤'[ids.indexOf(id)]);
  assert.ok(S.extra[0].text.includes(`(${bead.join('·')})`), '물방울이 맺힌 잎 번호가 글과 같다');
});

test('돌 세트: 예시 보고서의 표·글이 표본 모듈(ROCKS) 값과 같고, 분류 나무가 끝까지 하나씩 갈린다', async () => {
  const rk = await import('./scenes/specimens-rocks.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-rocks');
  const ids = ['granite', 'basalt', 'conglo', 'sand', 'mud'], DID = { stay: '맺혀 있었다', slow: '천천히 스며들었다', fast: '금방 스며' };
  assert.equal(S.table.length, ids.length);
  S.table.forEach((row, i) => { const R = rk.ROCKS[ids[i]]; assert.equal(row[3], rk.HARD_NAME[R.hard], `${row[0]} 긁기`); assert.equal(row[4], rk.WATER_NAME[R.water], `${row[0]} 물`); assert.equal(row[5] === '층이 있다', R.layers); });
  ids.forEach((id, i) => { const R = rk.ROCKS[id]; assert.ok(S.obs[i].text.includes(`약 ${R.cm} cm`), `obs ${i} 크기`); assert.ok(S.obs[i].text.includes(DID[R.water]), `obs ${i} 물`); assert.ok(S.obs[i].text.includes(`${R.like}과 닮았다(이름은 추정)`), `obs ${i} 이름은 추정으로만`); });
  const specs = rk.SPECIMENS.map((f) => f());
  assert.deepEqual(specs.map((s) => s.cm), ids.map((id) => rk.ROCKS[id].cm));
  specs.forEach((sp) => { const R = rk.ROCKS[sp.id]; assert.equal(/긁히지 않/.test(sp.notes.scratch), R.hard === 3, `${sp.no} 긁기 알림`); assert.equal(/맺/.test(sp.notes.drop), R.water === 'stay', `${sp.no} 물 알림`); });
  const leaves = []; const walk = (n) => (n.yes ? (walk(n.yes), walk(n.no)) : leaves.push(...n.items)); walk(S.tree);
  assert.deepEqual(leaves.sort(), ['①', '②', '③', '④', '⑤']); assert.ok(leaves.length === 5, '끝 칸마다 한 개');
});

test('씨앗 세트: 예시 보고서의 표·글이 표본 모듈(TRAITS) 값과 같고, 털옷에 붙는 것은 ③뿐이며 분류 나무가 끝까지 갈린다', async () => {
  const sd = await import('./scenes/specimens-seeds.js'), { sampleFor } = await import('./data/observe-samples.js'), S = sampleFor('observe-seeds');
  const ids = ['wing', 'para', 'hook', 'pod', 'berry'];
  assert.equal(S.table.length, ids.length);
  S.table.forEach((row, i) => { const T = sd.TRAITS[ids[i]]; assert.equal(row[2], `약 ${T.fall}초`, `${row[0]} 시간`); assert.equal(row[3], sd.BLOW_NAME(T.blow), `${row[0]} 불기`); assert.equal(row[4], T.cloth ? '붙는다' : '안 붙는다', `${row[0]} 털옷`); });
  ids.forEach((id, i) => { const T = sd.TRAITS[id]; assert.ok(S.obs[i].text.includes(`${T.fall}초`), `obs ${i} 시간`); });
  assert.deepEqual(ids.filter((id) => sd.TRAITS[id].cloth), ['hook']);
  assert.ok(S.obs[3].text.includes(`약 ${sd.TRAITS.pod.burst} cm`), '꼬투리 튕긴 거리');
  const longest = ids.reduce((a, b) => (sd.TRAITS[a].fall > sd.TRAITS[b].fall ? a : b)); assert.equal(longest, 'para'); assert.match(S.obs[1].text, /가장 오래/);
  const specs = sd.SPECIMENS.map((f) => f());
  assert.deepEqual(specs.map((s) => s.cm), ids.map((id) => sd.TRAITS[id].cm));
  specs.forEach((sp) => { const T = sd.TRAITS[sp.id]; assert.ok(sp.notes.drop.includes(`${T.fall}초`), `${sp.no} 떨어뜨리기 알림`); assert.equal(/걸려|들려/.test(sp.notes.cloth), T.cloth, `${sp.no} 털옷 알림`); });
  assert.ok(specs[3].notes.touch && specs[4].notes.cut, '꼬투리 건드리기·열매 가르기');
  const leaves = []; const walk = (n) => (n.yes ? (walk(n.yes), walk(n.no)) : leaves.push(...n.items)); walk(S.tree);
  assert.deepEqual(leaves.sort(), ['①', '②', '③', '④', '⑤']);
});

test('발명 우산 세트: 기법 8가지가 하나씩 설계로 있고, 시험 값(세 번 평균)과 예시 설명서·3분 설명의 숫자가 모형과 같다', async () => {
  const um = await import('./scenes/invent-umbrella.js'), { INVENT_SETS } = await import('./data/invent-sets.js'), { inventSampleFor, TALK_QUESTIONS } = await import('./data/invent-samples.js');
  const D = um.DESIGNS, avg = (a) => Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10;
  assert.deepEqual(um.ORDER.slice().sort(), Object.keys(D).sort());
  assert.deepEqual(um.ORDER.map((k) => D[k].tech).filter(Boolean).sort(), TECHNIQUES.map((t) => t.id).sort(), '기법마다 설계 하나');
  for (const k of um.ORDER) { const d = D[k]; assert.equal(d.trials.length, 3, k); assert.equal(avg(d.trials), d.floor, `${k} 평균`); assert.ok(d.floor > 0 && d.floor < um.WET_ML, k); assert.ok(d.what && d.minus && d.more && d.think.length, k); }
  assert.ok(D.ring.floor < D.lean.floor && um.ORDER.filter((k) => D[k].tech).every((k) => D[k].floor < D.ring.floor), '기법 설계는 기존 꽂이보다 바닥 물이 적다');
  const set = INVENT_SETS.find((s) => s.id === 'invent-umbrella'); assert.ok(set && set.mod === um);
  assert.deepEqual(CONTEST_OF['invent-umbrella'], ['invent']); assert.equal(primaryContest('invent-umbrella'), 'invent');
  const cfg = reportCfg('invent-umbrella', 'elem', 'invent'); assert.ok(cfg.problem && cfg.table.rows.includes('기존 고리 꽂이'));
  assert.ok(emptyReport(set.unit, cfg, 'elem', 'invent').cells.motive.includes('우산'), '불편했던 점 미리 채움');
  const X = inventSampleFor('invent-umbrella');
  assert.deepEqual(X.table[0].slice(1, 4).map(Number), D.ring.trials); assert.equal(Number(X.table[0][4]), D.ring.floor);
  assert.deepEqual(X.table[2].slice(1, 4).map(Number), D.use.trials); assert.equal(Number(X.table[2][4]), D.use.floor);
  X.table.forEach((r) => assert.equal(Number(r[4]), avg(r.slice(1, 4).map(Number)), `${r[0]} 평균`));
  assert.ok(X.result.includes(`${D.ring.floor} mL`) && X.result.includes(`${D.use.floor} mL`));
  assert.ok(X.talk.some(([, t]) => t.includes(`${D.ring.floor} mL`) && t.includes(`${D.use.floor} mL`)), '3분 설명 숫자');
  for (const f of [X.motiveDraw, X.designDraw, X.improveDraw]) assert.ok(!/NaN|undefined/.test(f()), '연필 그림');
  const keys = new Set(formTemplate('invent', 'elem').cells.map((c) => c.key));
  for (const q of TALK_QUESTIONS) assert.ok(keys.has(q.cell), `질문 → 칸 ${q.cell}`);
  assert.deepEqual([...new Set(TALK_QUESTIONS.map((q) => q.judge))].sort(), ['경제성', '노력도', '실용성', '창의성', '탐구성'].sort());
  assert.equal(X.who.name, '예시', '예시 설명서에는 실제 학생 이름을 쓰지 않는다');
  assert.ok(!/필즈|\bFC\b/.test(JSON.stringify([D, X.motive, X.think, X.borrow, X.idea, X.talk])), '회사 이름 없음');
});

test('발명 세트 공통: 세트마다 기법 8가지 설계·불편한 장면·기존 물건이 있고, 예시 설명서 표가 모형 값과 같으며 이름 없는 예시다', async () => {
  const { INVENT_SETS } = await import('./data/invent-sets.js'), { inventSampleFor } = await import('./data/invent-samples.js');
  const avg = (a) => Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10;
  assert.ok(INVENT_SETS.length >= 2);
  for (const set of INVENT_SETS) {
    const M = set.mod, D = M.DESIGNS;
    for (const k of ['DESIGNS', 'ORDER', 'TEST', 'META', 'VIEWS', 'mountDesign']) assert.ok(M[k], `${set.id} ${k}`);
    assert.equal(D[M.ORDER[0]].tech, null, `${set.id} 첫째 = 불편한 장면`); assert.equal(M.ORDER[1], M.META.base, `${set.id} 둘째 = 기존 물건`);
    assert.deepEqual(M.ORDER.map((k) => D[k].tech).filter(Boolean).sort(), TECHNIQUES.map((t) => t.id).sort(), `${set.id} 기법마다 설계 하나`);
    for (const k of M.ORDER) { assert.equal(avg(D[k].trials), D[k].floor, `${set.id} ${k} 평균`); assert.ok(D[k].what && D[k].minus && D[k].more && D[k].think.length, `${set.id} ${k}`); }
    assert.ok(M.ORDER.filter((k) => D[k].tech).every((k) => D[k].floor < D[M.META.base].floor) && D[M.META.base].floor < D[M.ORDER[0]].floor, `${set.id} 기존 < 불편, 기법 < 기존`);
    assert.deepEqual(CONTEST_OF[set.id], ['invent']); const cfg = reportCfg(set.id, 'elem', 'invent'); assert.ok(cfg.problem && cfg.table.columns.every((c, j) => !j || c.includes(M.META.unit)), `${set.id} 표 단위`);
    const X = inventSampleFor(set.id); assert.ok(X, `${set.id} 예시`); assert.equal(X.who.name, '예시');
    assert.deepEqual(X.table[0].slice(1, 4).map(Number), D[M.META.base].trials, `${set.id} 기존 줄`);
    X.table.forEach((r) => assert.equal(Number(r[4]), avg(r.slice(1, 4).map(Number)), `${set.id} ${r[0]} 평균`));
    const last = X.table[X.table.length - 1].slice(1, 4).map(Number); assert.ok(M.ORDER.some((k) => JSON.stringify(D[k].trials) === JSON.stringify(last)), `${set.id} 고친 뒤 = 설계 하나의 값`);
    assert.ok(X.talk.length === 6 && X.talk.some(([, t]) => [' ', ''].some((sp) => t.includes(`${D[M.META.base].floor}${sp}${M.META.unit}`))), `${set.id} 3분 설명 숫자`);
    for (const f of [X.motiveDraw, X.designDraw, X.improveDraw]) assert.ok(!/NaN|undefined/.test(f()), `${set.id} 연필 그림`);
  }
  const door = INVENT_SETS.find((s) => s.id === 'invent-door'); assert.match(door.mod.TEST.how, /진짜 손가락은 절대/); assert.match(door.lead, /진짜 손가락은 절대/);
});

test('발명 대회 날 모의: 질문 목록이 기준 네 가지를 고르게 묻고, 시연 질문이 하나 있으며, 배점이 대회 안내와 같다', async () => {
  const { INVENT_SETS } = await import('./data/invent-sets.js');
  const { CONTEST_GUIDE } = await import('./data/contests.js');
  const { planFor, CRIT } = await import('./invent-mock.js');
  assert.deepEqual(CRIT.map((c) => parseInt(c.pts, 10)), [35, 30, 20, 15]);
  assert.equal(CRIT.reduce((a, c) => a + parseInt(c.pts, 10), 0), 100);
  assert.match(CONTEST_GUIDE.invent.facts.find((f) => f[0] === '심사')[1], /심사위원 3명 — 학생 발표 3분 \+ 질문 10분/);
  for (const set of INVENT_SETS) for (let r = 0; r < 20; r++) {
    for (const [qmin, n] of [[10, 8], [5, 4]]) {
      const P = planFor(set, qmin);
      assert.equal(P.length, n, `${set.id} ${qmin}분 질문 수`);
      assert.equal(P.filter((x) => x.demo).length, 1, `${set.id} 시연 질문 하나`);
      assert.equal(new Set(P.map((x) => x.q)).size, n, `${set.id} 같은 질문 두 번`);
      assert.deepEqual([...new Set(P.map((x) => x.crit))].sort(), ['c', 'e', 'm', 'p'], `${set.id} 기준 네 가지`);
      assert.ok(P.every((x) => x.judge >= 0 && x.judge <= 2 && x.q && x.cell), `${set.id} 심사위원·칸`);
      assert.ok(!(P.some((x) => x.q === '이미 팔고 있는 물건과 무엇이 다른가요?') && P.some((x) => x.cell === 'idea' && x.q !== '이미 팔고 있는 물건과 무엇이 다른가요?')), `${set.id} 다른 점 질문 두 번`);
    }
  }
});

test('발명 서류: 예시 탐구일지의 잰 값이 예시 설명서 표·3D 시험 모형 값과 같고, 날짜가 차례대로다', async () => {
  const { INVENT_SETS } = await import('./data/invent-sets.js');
  const { inventSampleFor } = await import('./data/invent-samples.js');
  const { journalEntries } = await import('./invent-docs.js');
  for (const set of INVENT_SETS) {
    const E = journalEntries(set), X = inventSampleFor(set.id), D = set.mod.DESIGNS, base = D[set.mod.META.base];
    assert.ok(E.length >= 8, `${set.id} 날 수`);
    assert.ok(E.every((e, i) => !i || e.day > E[i - 1].day), `${set.id} 날짜 차례`);
    const nums = E.filter((e) => e.num).map((e) => e.num);
    assert.equal(nums.length, 3, `${set.id} 잰 날 셋`);
    assert.match(nums[0], new RegExp(`평균 ${base.floor}\\s?${set.mod.META.unit}$`), `${set.id} 기존 물건 평균`);
    assert.ok(X.table.every((r, i) => nums[i].startsWith(`${r[1]} · ${r[2]} · ${r[3]}`)), `${set.id} 표와 같음`);
    assert.ok(!E.some((e) => /undefined|NaN|을\(를\)/.test(JSON.stringify(e))), `${set.id} 빈 값`);
  }
});

test('선행 기술 조사표: 세트마다 이미 있는 것이 둘 이상이고, 3D의 「이미 있는 물건」 설계가 모두 들어가며, 다른 점이 빈칸 없다', async () => {
  const { INVENT_SETS } = await import('./data/invent-sets.js');
  const { priorRows, priorHtml, PRIOR } = await import('./invent-docs.js');
  for (const set of INVENT_SETS) {
    const R = priorRows(set), D = set.mod.DESIGNS;
    assert.ok(R.length >= 2, `${set.id} 행 수`);
    assert.ok(R.every((r) => r.name && r.what && /내 것은|차별점/.test(r.diff)), `${set.id} 다른 점`);
    for (const [k, d] of Object.entries(D)) if (d.known) assert.ok(PRIOR[set.id].known?.[k], `${set.id} ${k} 이미 있는 물건 행`);
    assert.ok(PRIOR[set.id].keywords.length >= 3, `${set.id} 검색어`);
    assert.ok(!/undefined|NaN/.test(priorHtml(set, true) + priorHtml(set, false)), `${set.id} 빈 값`);
  }
});

test('발명 서류: 빈 양식은 세트 없이도 그려지고, 세 장 묶음은 쪽이 셋이다', async () => {
  const { blankPackHtml, journalHtml, priorHtml, summaryHtml, PREP_STEPS } = await import('./invent-docs.js');
  for (const h of [journalHtml(null, false), priorHtml(null, false), summaryHtml(null, false)]) assert.ok(!/undefined|NaN|예시 ·/.test(h));
  assert.equal((blankPackHtml().match(/class="ij-page"/g) || []).length, 3);
  assert.ok(PREP_STEPS.length >= 6 && PREP_STEPS.some((x) => x.doc === '선행 기술 조사표'));
});
