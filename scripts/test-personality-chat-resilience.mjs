import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../personality/index.html',import.meta.url),'utf8');
assert.doesNotMatch(html,/service-config\.js|CHAT_ENDPOINT|fetch\s*\(|XMLHttpRequest|sendBeacon/);
const scope={predefinedAnswers:{'정확한 질문':'준비한 답변'},typeNames:{A:'기획자형',B:'평화주의자형'}};
const advice=vm.runInNewContext(html.slice(html.indexOf('function localAdvice('),html.indexOf('function sendChat('))+';localAdvice',scope);
const result={isMixed:true,primaryType:'A',secondaryType:'B'};
assert.equal(advice('정확한 질문',result,'young'),'준비한 답변');
assert.equal(advice('constructor',result,'young'),'');
assert.equal(advice('처음 보는 주제',result,'young'),'');
for(const age of ['young','middle','high'])for(const q of ['계산 실수','문장제','집중이 잘 안 돼요','오답','친구','수학','실험','학습 방법']){
 const text=advice(q,result,age);
 assert.match(text,/기획자형/);
 assert.match(text,/평화주의자형/);
 assert.doesNotMatch(text,/undefined/);
}
console.log('Local consultation tests passed');
