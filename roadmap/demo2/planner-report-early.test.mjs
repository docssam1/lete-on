import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const window={};
for(const file of ['planner-levels','planner','demo-content','planner-intake','planner-progression','planner-transition','planner-soma-current','planner-academy-data','planner-report-early']){
 vm.runInNewContext(readFileSync(new URL(file+'.js',import.meta.url),'utf8'),{window});
}
const {render}=window.PlannerReportEarly;
const sample={now:10,grade:'pre',age:5,fields:{year:2026,mon:11},lanes:[
 {id:'thinking',blocks:[{title:'<킨더팩토>',start:0,end:4},{title:'키즈팩토',start:4,end:12}]},
 {id:'calc',blocks:[{title:'완료 교재',completed:true,start:0,end:3}]}
]};
test('Early comparison matches calendar months and keeps academy examples out of own schedule',()=>{
 const html=render(sample);
 const rows=html.split('<tr>').slice(2);
 assert.match(rows[0],/2026.11.*&lt;킨더팩토&gt;.*Ray Kids A단계/);
 assert.match(rows[1],/2027.03.*키즈팩토.*Ray B단계/);
 assert.match(html,/2028.03.*소마셈 B5~B8.*필즈 입문/);
 assert.doesNotMatch(html,/완료 교재/);
 assert.equal(sample.lanes[0].blocks.length,2);
 const older=render({...sample,now:26,age:7,fields:{year:2026,mon:3}});
 assert.match(older,/현재 · 7세.*A반 사례.*소마셈 B1~B4/);
});
test('Early comparison respects toggles, missing dates, international calendars and older ages',()=>{
 assert.equal(render({...sample,grade:4}),'');
 assert.equal(render({...sample,now:null}),'');
 assert.equal(render({...sample,fields:{internationalCalendar:true}}),'');
 assert.equal(render({...sample,academyLines:{soma:false,fields:false,premier:false}}),'');
 const html=render({...sample,academyLines:{soma:false,premier:false},referenceOnly:['thinking']});
 assert.match(html,/필즈 S/);
 assert.doesNotMatch(html,/킨더팩토|소마|프리미어/);
});
test('Older primary pupils continue to see their own future books beyond the last class reference',()=>{
 const html=render({...sample,grade:3,age:null,now:70,lanes:[{id:'school',blocks:[
  {title:'초6-2',start:0,end:6},{title:'중1-1',start:6,end:18}
 ]}]});
 assert.match(html,/2027.05.*교과 · 중1-1/);
 assert.match(html,/프리미어1 참고표보다 약 25개월 후/);
 assert.match(html,/필즈 S1 가정학습 예시보다 약 30개월 후/);
 assert.match(html,/가정학습 사례로 비교/);
});
