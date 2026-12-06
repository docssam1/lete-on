 'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc10-2025-a-item-practice.js'),bank=pack.forPaper('amc10',2025,'A');
const locales=['ko','en','zh-Hans'];
test('2025 AMC 10A has 25 independently audited, item-specific practice questions in three locales',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc10',2025,'B'),null);assert.equal(pack.forPaper('amc12',2025,'A'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q,`Q${n}`);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);assert.ok(Number(q.answer)<=999);for(const locale of locales){const v=q.version[locale];assert.ok(v?.prompt?.trim(),`Q${n} ${locale}`);assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=3);}}
 const lines=fs.readFileSync(path.join(root,'competition/amc-item-concept-source-inventory.csv'),'utf8').trim().split(/\r?\n/).slice(1);
 const parse=line=>{const a=[];let s='',quoted=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&quoted){s+='"';i++;}else if(c==='"')quoted=!quoted;else if(c===','&&!quoted){a.push(s);s='';}else s+=c;}a.push(s);return a;};
 const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc10'&&r[1]==='2025'&&r[2]==='A').map(r=>[Number(r[3]),r[4].split(';')]));
 for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} source concepts`);
 for(const locale of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[locale].prompt)).size,25,`${locale} distinct prompts`);
 assert.deepEqual(Object.values(bank).map(q=>q.answer),['130','27','43','82','615','30','44','14','27','441','878','800','232','37','74','23','662','66','563','400','40','61','261','182','23']);
});
test('paper study and question helper choose the exact 2025 AMC 10A item practice pack',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2026-a-item-practice.js','competition/amc10-2026-b-item-practice.js','competition/amc12-2026-a-item-practice.js','competition/amc12-2026-b-item-practice.js','competition/aime-2026-i-item-practice.js','competition/aime-2026-ii-item-practice.js','competition/aime-2025-i-item-practice.js','competition/aime-2025-ii-item-practice.js','competition/amc10-2025-a-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc10',year:2025,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);
 const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct',`Q${n}`);assert.equal(matched.bank[n].number,n);assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}
});
