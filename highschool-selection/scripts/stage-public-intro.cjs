'use strict';
// Explicit public allowlist: never copy the whole program, server, bank or tests.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const source = path.resolve(__dirname, '..');
const files = [
  ['promo/index.html', 'promo/index.html'],
  ['promo/promo.css', 'promo/promo.css'],
  ['promo/home-page-turn.js', 'promo/home-page-turn.js'],
  ['promo/notices.js', 'promo/notices.js'],
  ['promo/admission-dates.js', 'promo/admission-dates.js'],
  ['promo/admission-calendar-data.js', 'promo/admission-calendar-data.js'],
  ['promo/admission-calendar.js', 'promo/admission-calendar.js'],
  ['promo/course-navigation.js', 'promo/course-navigation.js'],
  ['data/academy-notices.js', 'data/academy-notices.js'],
  ['data/course-admissions.js', 'data/course-admissions.js'],
  ['data/diagnostic-guides.js', 'data/diagnostic-guides.js'],
  ['data/curriculum-paths.js', 'data/curriculum-paths.js'],
  ['data/available-mocks.js', 'data/available-mocks.js'],
  ['data/official-exam-specs.js', 'data/official-exam-specs.js'],
  ['promo/assets/fonts/pretendard-var.woff2', 'promo/assets/fonts/pretendard-var.woff2'],
  ['promo/assets/fonts/OFL-Pretendard.txt', 'promo/assets/fonts/OFL-Pretendard.txt'],
  ['promo/assets/demo/geometry-board-8s.gif', 'promo/assets/demo/geometry-board-8s.gif'],
  ['promo/assets/demo/geometry-board-still.webp', 'promo/assets/demo/geometry-board-still.webp'],
  ['promo/assets/logos/sh.png', 'promo/assets/logos/sh.png'],
  ['promo/assets/logos/dp.png', 'promo/assets/logos/dp.png'],
  ['promo/assets/logos/wm-transparent-v2.png', 'promo/assets/logos/wm-transparent-v2.png'],
  ['promo/assets/logos/ed-transparent-v2.png', 'promo/assets/logos/ed-transparent-v2.png'],
  ['promo/assets/logos/dg.webp', 'promo/assets/logos/dg.webp'],
  ['promo/assets/logos/sm-transparent-v2.png', 'promo/assets/logos/sm-transparent-v2.png'],

  ['shared/app.css', 'shared/app.css'],
  ['shared/ink.js', 'shared/ink.js'],
  ['shared/ink.css', 'shared/ink.css'],
  ['shared/diagnostic-trend.css', 'shared/diagnostic-trend.css'],
  ['shared/diagnostic-trend.js', 'shared/diagnostic-trend.js'],
  ['shared/gaegu.css', 'shared/gaegu.css'],
  ['shared/fonts/gaegu-700.woff2', 'shared/fonts/gaegu-700.woff2'],
  ['shared/fonts/OFL-Gaegu.txt', 'shared/fonts/OFL-Gaegu.txt'],
  ['shared/self-check-comments.js', 'shared/self-check-comments.js'],
  ['data/public-exam-profiles.js', 'data/public-exam-profiles.js'],
  ['data/catalog.js', 'data/catalog.js'],
  ['data/academy-engagement.js', 'data/academy-engagement.js'],
  ['data/standard-exam-policy.js', 'data/standard-exam-policy.js'],
  ['public/exam-entry.html', 'login.html'],
  ['public/exam-entry.js', 'exams/app.js'],
  ['public/exam-entry.css', 'exams/app.css'],
  ['levelup-review/index.html', 'study/index.html'],
  ['levelup-review/app.js', 'study/app.js'],
  ['levelup-review/math-markup.js', 'study/math-markup.js'],
  ['levelup-review/problem-tips.js', 'study/problem-tips.js'],
  ['levelup-review/styles.css', 'study/styles.css'],
  ['../fields-classic/question-bank/math-markup.css', 'study/math-markup.css'],
  ['levelup-review/student-source.js', 'study/student-source.js'],
  ['public/index.html', 'index.html']
];

// Preview HTML can carry its own version strings. Replace them with hashes of
// the files actually going to Pages, including the student-only data source.
function prepareEntry(entries, filename) {
  let html = entries.get(filename).toString('utf8');
  if (filename === 'study/index.html') {
    html = html.replace('<span class="prototype">검수판</span>', '')
      .replace('<!-- STUDENT_SOURCE -->', '<script src="./student-source.js"></script>');
  }
  const assets = [];
  html = html.replace(/\b(src|href)=(["'])(\.\.?\/[\w./-]+\.(?:js|css))(?:\?[^"']*)?\2/g,
    (_, attr, quote, url) => {
      const name = path.posix.join(path.posix.dirname(filename), url);
      if (!entries.has(name)) throw new Error(`Missing public asset ${name} in ${filename}`);
      assets.push(name);
      const hash = createHash('sha256').update(entries.get(name)).digest('hex').slice(0, 12);
      return `${attr}=${quote}${url}?v=${hash}${quote}`;
    });
  if (filename === 'study/index.html') {
    // app.js decides whether to use the private preview as soon as it runs.
    const app = assets.indexOf('study/app.js');
    for (const name of ['study/student-source.js', 'study/math-markup.js', 'study/app.js']) {
      const index = assets.indexOf(name);
      if (index < 0 || index > app || assets.lastIndexOf(name) !== index) {
        throw new Error(`Invalid study script order or count for ${name}`);
      }
    }
  }
  entries.set(filename, html);
}

function stagePublicIntro(dest) {
  if (!dest) throw new Error('A new --dest directory is required');
  const target = path.resolve(dest);
  if (fs.existsSync(target)) throw new Error('Destination must not exist; refusing to overwrite');
  // Read and validate all inputs before creating the destination.
  const entries = new Map(files.map(([from,to]) => {
    const filename=path.join(source,from);
    if (fs.lstatSync(filename).isSymbolicLink()) throw new Error('Symlink source rejected');
    return [to, fs.readFileSync(filename)];
  }));
  prepareEntry(entries, 'login.html');
  prepareEntry(entries, 'study/index.html');
  fs.mkdirSync(target,{recursive:true});
  for (const [to,bytes] of entries) {
    const filename=path.join(target,to);
    fs.mkdirSync(path.dirname(filename),{recursive:true});
    fs.writeFileSync(filename,bytes,{flag:'wx'});
  }
  return [...entries.keys()];
}
if (require.main===module) {
  const i=process.argv.indexOf('--dest');
  console.log(JSON.stringify({files:stagePublicIntro(i<0?null:process.argv[i+1])}));
}
module.exports={stagePublicIntro};
