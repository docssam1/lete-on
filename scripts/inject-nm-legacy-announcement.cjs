#!/usr/bin/env node
// Adds the migration notice only to the legacy Pages staging copy.
// The source submodule and the new standalone site are left untouched.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(process.argv[2] || '');
if (!process.argv[2] || !fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  console.error('Usage: node scripts/inject-nm-legacy-announcement.cjs <staged-number-magic-directory>');
  process.exit(2);
}

const marker = 'data-nm-legacy-announcement-loader';
const loader = `<script ${marker}>(function(){var m=location.pathname.match(/^(.*\\/number_magic\\/)/);var b=m?m[1]:'/number_magic/';var s=document.createElement('script');s.src=b+'legacy-announcement.js?v=20261208';s.defer=true;document.head.appendChild(s)})()</script>`;
const announcement = String.raw`(function(){
  if (window.__nmLegacyNoticeInstalled) return;
  window.__nmLegacyNoticeInstalled = true;
  var target = 'https://docssam1.github.io/number_magic/';
  var style = document.createElement('style');
  style.textContent = [
    '#nm-legacy-notice{position:sticky;top:0;z-index:2147483000;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:12px;min-height:46px;padding:7px 46px 7px 14px;background:#172b55;color:#fff;font:600 14px/1.4 system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;box-shadow:0 2px 8px rgba(12,28,58,.2)}',
    '#nm-legacy-notice .nm-notice-copy{margin:0;text-align:center}',
    '#nm-legacy-notice a{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:0 14px;border:1px solid #e4c875;border-radius:18px;background:#f6e7b2;color:#172b55;font-weight:800;text-decoration:none;white-space:nowrap}',
    '#nm-legacy-notice a:focus-visible,#nm-legacy-notice button:focus-visible{outline:3px solid #fff;outline-offset:2px}',
    '#nm-legacy-notice button{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:21px;line-height:1;cursor:pointer}',
    '@media(max-width:520px){#nm-legacy-notice{gap:8px;justify-content:flex-start;padding-left:12px;font-size:12px}#nm-legacy-notice .nm-notice-copy{flex:1;text-align:left}#nm-legacy-notice a{padding:0 10px;font-size:12px}}',
    '@media print{#nm-legacy-notice{display:none!important}}'
  ].join('');
  (document.head || document.documentElement).appendChild(style);
  function mount(){
    if (!document.body || document.getElementById('nm-legacy-notice')) return;
    var bar=document.createElement('aside');
    bar.id='nm-legacy-notice';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','수의 마법 사이트 주소 변경 안내');
    var copy=document.createElement('p');
    copy.className='nm-notice-copy';
    copy.textContent='수의 마법 사이트 주소가 바뀌었어요. 앞으로 새 주소를 이용해 주세요.';
    var link=document.createElement('a');
    link.href=target;
    link.textContent='새 주소로 이동';
    var close=document.createElement('button');
    close.type='button';
    close.setAttribute('aria-label','주소 안내 닫기');
    close.textContent='×';
    close.addEventListener('click',function(){bar.remove()});
    bar.append(copy,link,close);
    document.body.insertBefore(bar,document.body.firstChild);
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true}); else mount();
})();`;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      const html = fs.readFileSync(file, 'utf8');
      if (html.includes(marker)) continue;
      const headClose = html.search(/<\/head\s*>/i);
      if (headClose < 0) {
        console.warn(`Skipped HTML without </head>: ${path.relative(root, file)}`);
        continue;
      }
      fs.writeFileSync(file, html.slice(0, headClose) + loader + html.slice(headClose));
    }
  }
}

fs.writeFileSync(path.join(root, 'legacy-announcement.js'), announcement + '\n');
walk(root);
const htmlFiles = [];
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) htmlFiles.push(file);
  }
}
collect(root);
const injected = htmlFiles.filter((file) => fs.readFileSync(file, 'utf8').includes(marker));
if (!injected.length) throw new Error('No HTML pages received the legacy notice loader.');
console.log(`Injected legacy notice into ${injected.length} HTML pages under ${root}`);
