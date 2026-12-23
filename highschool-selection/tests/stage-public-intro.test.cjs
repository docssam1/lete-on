'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { tmpdir } = require('node:os');
const { createHash } = require('node:crypto');
const { stagePublicIntro } = require('../scripts/stage-public-intro.cjs');

function destination(t) {
  const parent = fs.mkdtempSync(path.join(tmpdir(), 'lete-study-stage-'));
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  return path.join(parent, 'highschool-selection');
}

function mockTemplate(t, transform) {
  const source = path.resolve(__dirname, '../levelup-review/index.html');
  const read = fs.readFileSync;
  t.mock.method(fs, 'readFileSync', (filename, ...args) => {
    if (filename === source) return Buffer.from(transform(read(source, 'utf8')));
    return read(filename, ...args);
  });
}

test('Pages loads the protected study source and math before the app, even with preview versions', t => {
  const dest = destination(t);
  mockTemplate(t, html => html.replace(/\.\/app\.js[^"]*"/, './app.js?v=preview&build=1"'));
  const files = stagePublicIntro(dest);
  const study = fs.readFileSync(path.join(dest, 'study/index.html'), 'utf8');
  assert.doesNotMatch(study, /검수판|STUDENT_SOURCE|preview|private-pack/);
  assert.deepEqual([...study.matchAll(/<script src="\.\/([\w.-]+)\?v=[a-f0-9]{12}"><\/script>/g)].map(m => m[1]),
    ['problem-tips.js', 'math-markup.js', 'student-source.js', 'app.js']);
  assert.deepEqual(files.filter(f => f.startsWith('study/')).sort(), [
    'study/app.js', 'study/index.html', 'study/math-markup.css', 'study/math-markup.js',
    'study/problem-tips.js', 'study/student-source.js', 'study/styles.css'
  ]);
  for (const filename of ['study/index.html', 'login.html']) {
    const html = fs.readFileSync(path.join(dest, filename), 'utf8');
    const urls = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css)(?:\?[^"]*)?)"/g)].map(m => m[1]);
    assert.ok(urls.length > 0);
    for (const url of urls) {
      const [source] = url.split('?');
      const bytes = fs.readFileSync(path.resolve(dest, path.dirname(filename), source));
      const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
      assert.equal(url, source + '?v=' + hash);
    }
  }
});

test('a missing student adapter aborts the build before writing a preview-only site', t => {
  const dest = destination(t);
  mockTemplate(t, html => html.replace('<!-- STUDENT_SOURCE -->', ''));
  assert.throws(() => stagePublicIntro(dest), /study\/student-source\.js/);
  assert.equal(fs.existsSync(dest), false);
});
