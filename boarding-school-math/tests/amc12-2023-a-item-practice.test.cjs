'use strict';
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pack=require('../competition/amc12-2023-a-item-practice.js'),bank=pack.forPaper('amc12',2023,'A'),locales=['ko','en','zh-Hans'];
test('2023 AMC 12A has 25 source-linked analogous exercises in Korean, English and Singapore Chinese',()=>{
 assert.equal(Object.keys(bank).length,25);assert.equal(pack.forPaper('amc12',2023,'B'),null);assert.equal(pack.forPaper('amc10',2023,'A'),null);
 for(let n=1;n<=25;n++){const q=bank[n];assert.ok(q);assert.equal(q.number,n);assert.ok(q.tags.length);assert.match(q.answer,/^\d{1,3}$/);for(const l of locales){const v=q.version[l];assert.ok(v?.prompt?.trim());assert.ok(v?.hint?.trim());assert.ok(v?.working?.trim());assert.ok(v.working.split('\n').filter(Boolean).length>=2);}}
 const lines=fs.readFileSync(path.join(root,'competition/amc-item-concept-source-inventory.csv'),'utf8').trim().split(/\r?\n/).slice(1);const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};
 const refs=new Map(lines.map(parse).filter(r=>r[0]==='amc12'&&r[1]==='2023'&&r[2]==='A').map(r=>[Number(r[3]),r[4].split(';')]));for(let n=1;n<=25;n++)assert.deepEqual(bank[n].tags,refs.get(n),`Q${n} source concepts`);
 for(const l of locales)assert.equal(new Set(Object.values(bank).map(q=>q.version[l].prompt)).size,25,`${l} prompts distinct`);
 for(let n=1;n<=25;n++){assert.match(bank[n].version.ko.prompt,/[가-힣]/,`Korean Q${n}`);assert.doesNotMatch(bank[n].version.en.prompt,/[가-힣]/,`English Q${n}`);assert.match(bank[n].version['zh-Hans'].prompt,/[\u4e00-\u9fff]/,`Chinese Q${n}`);}
 assert.deepEqual(Object.values(bank).map(q=>q.answer),["36","19","7","18","25","16","6","8","7","80","45","575","15","6","4","7","24","6","1","2","7","2","3","6","1"]);
});
test('paper study and tutor matcher route each 2023 AMC 12A question to its authored exercise',()=>{
 const c={console};c.window=c;vm.createContext(c);
 for(const f of ['competition/amc-original-paper-library.js','competition/amc-original-answer-key-reference.js','competition/amc-original-item-concept-reference.js','competition/amc-study-paper-manifest.js','competition/paper-review-concept-practice.js','competition/amc10-2023-a-item-practice.js','competition/amc10-2023-b-item-practice.js','competition/amc12-2023-a-item-practice.js','competition/aime-chinese-solutions.js','competition/paper-review-study.js','shared/contest-practice-match.js'])vm.runInContext(read(f),c,{filename:f});
 const paper={program:'amc12',year:2023,form:'A'},study=c.GFIELDPaperReviewStudy.paperFor(paper);assert.equal(Object.keys(study.itemSpecific).length,25);const matched=c.GFIELDContestPracticeMatch.bankFor(paper,study);for(let n=1;n<=25;n++){assert.equal(matched.info[n].status,'direct');assert.equal(matched.bank[n].answer,bank[n].answer);assert.equal(study.itemSpecific[n].version.ko.prompt,bank[n].version.ko.prompt);}
});
test('review page registers the 2023 AMC 12A exercise pack',()=>assert.match(read('competition-paper-review.html'),/amc12-2023-a-item-practice\.js/));
