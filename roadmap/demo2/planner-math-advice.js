(function(g){
'use strict';
function stage(value){
 const text=String(value||'').replace(/\s+/g,'');
 const term=text.match(/(?<![0-9고등-])(?:중(?:등)?|초(?:등)?)?[1-6]-[12](?!\d)/)?.[0];
 if(term)return term.replace(/^초등?/,'').replace('중등','중');
 const subject=text.match(/공통수학[12]|미적분(?:Ⅱ|Ⅰ|II|I|2|1)|확률과통계|확통|대수|기하/)?.[0];
 if(subject?.startsWith('미적분'))return /Ⅱ|II|2/.test(subject)?'미적분Ⅱ':'미적분Ⅰ';
 return subject==='확률과통계'||subject==='확통'?'확률과 통계':subject;
}
// One short coaching note per scheduled course, independent of unit numbering.
const advice={
'1-1':['수를 셀 때 물건마다 손을 한 번씩 짚게 해 주세요. 마지막에 말한 수가 전체 개수라는 점이 중요해요.','놓인 자리를 바꿔도 개수가 같다는 걸 아이가 알아채는지 보세요.'],
'1-2':['손가락으로 하나씩 세더라도 서두르지 마세요. 점차 10을 먼저 묶어 계산하도록 도와주세요.','같은 답을 다른 방법으로 구했다면 어떤 방법이 더 편했는지 들어 보세요.'],
'2-1':['받아올림과 받아내림이 헷갈리면 낱개 열 개와 한 묶음을 직접 바꿔 보세요.','문장제에서 ‘더 많다’만 보고 더하기 쉬워요. 어느 쪽의 수를 모르는지 먼저 짚어 주세요.'],
'2-2':['구구단을 외워도 문장제에서 막히면 한 묶음에 몇 개씩, 모두 몇 묶음인지 나눠 보세요.','묶음마다 개수가 같은지 먼저 살펴보세요. 남는 낱개까지 곱셈에 넣기 쉬워요.'],
'3-1':['곱셈과 나눗셈을 함께 보세요. 곱해서 원래 수가 되는지 확인하는 습관이 검산에 도움이 돼요.','분수를 비교할 때는 전체 크기가 같은지 먼저 보세요. 조각 수만 세면 크기를 거꾸로 판단하기 쉬워요.'],
'3-2':['세로셈이 길어지면 자리를 잘못 맞추기 쉬워요. 계산 전에 답이 대략 얼마일지 짐작해 보세요.','나머지가 생기면 문제의 마지막 문장을 다시 읽어 보세요. 남은 것까지 담아야 한다면 한 묶음이 더 필요할 수 있어요.'],
'4-1':['큰 수를 계산할 때는 0이 어느 자리를 지키는지 보세요. 어림한 값과 비교하면 빠뜨린 자리를 찾기 쉬워요.','도형을 돌리거나 뒤집었을 때도 같은 길이와 각을 찾아 표시해 보세요.'],
'4-2':['소수는 자릿수가 많다고 더 크지 않아요. 같은 자리에 놓인 숫자끼리 비교해 보세요.','도형 이름을 하나로만 정하기 쉬워요. 정사각형이 직사각형이기도 한 이유를 설명할 수 있는지 보세요.'],
'5-1':['통분할 때 분모와 분자를 왜 같은 수로 곱하는지 짚어 주세요. 조각 크기를 맞춰야 분수를 더하고 뺄 수 있어요.','약수와 배수가 헷갈리면 무엇을 똑같이 나누고 무엇이 반복되는지 그림으로 정리해 보세요.'],
'5-2':['분수나 소수를 곱하기 전에 답이 원래 수보다 커질지 작아질지 예상해 보세요.','평균이 나오면 전체 합과 개수를 따로 적어 보세요. 두 집단의 크기가 다르면 평균끼리 더해 반으로 나눌 수 없어요.'],
'6-1':['비율을 구할 때 무엇을 기준으로 삼았는지 먼저 표시해 보세요. 기준이 바뀌면 나누는 수도 달라져요.','겉넓이와 부피가 함께 나오면 단위부터 구분해 보세요. 붙인 면은 겉넓이에서 빠져도 부피는 그대로예요.'],
'6-2':['분수로 나눌 때 뒤집는 수를 헷갈리면 몫에 나누는 수를 곱해 원래 값이 나오는지 보세요.','비례배분에서는 주어진 값이 합인지 차인지 먼저 보세요. 한 몫을 구하는 식이 달라져요.'],
'중1-1':['음수와 괄호가 함께 나오면 부호가 바뀌는 줄을 생략하지 마세요. 방정식에서도 같은 실수가 반복되기 쉬워요.','미지수가 무엇인지 단위까지 적고, 구한 값이 원래 상황에서 가능한지 확인해 보세요.'],
'중1-2':['도형의 성질을 익힐 때는 그림에서 같아 보이는 길이와 문제에서 같다고 준 길이를 구분해 주세요.','보조선을 그었다면 어떤 두 각이나 변을 비교하려고 그었는지 설명해 보세요.'],
'중2-1':['일차함수의 식을 바꾸면 기울기와 절편 중 무엇이 바뀌는지 그래프에서 확인해 보세요.','두 식을 세웠다면 교점이 문제에서 무엇을 뜻하는지도 짚어 보세요.'],
'중2-2':['닮은 도형은 대응하는 꼭짓점부터 표시하세요. 변의 비를 거꾸로 쓰는 실수를 줄일 수 있어요.','길이의 비를 넓이의 비로 그대로 쓰기 쉬워요. 닮음비를 제곱하는 이유까지 확인해 보세요.'],
'중3-1':['인수분해한 식을 다시 전개해 보세요. 부호를 놓치면 이차방정식의 근까지 달라져요.','이차방정식의 근을 그래프의 가로축과 만나는 점의 x좌표로도 읽어 보세요. 고등수학에서 자주 연결돼요.'],
'중3-2':['삼각비는 기준각을 먼저 표시하세요. 같은 직각삼각형도 기준각에 따라 맞은편 변이 달라져요.','원 안에서 같은 각을 찾았다면 어느 호를 바라보는지 짚어 보세요. 그림 모양만으로 판단하기 쉬워요.'],
'공통수학1':['인수분해 공식을 외웠어도 항의 순서가 바뀌면 막힐 수 있어요. 공통인수부터 찾는 습관을 들여 주세요.','다음 과정과 병행할 때는 문자식으로 나누기 전에 그 식이 0인 경우를 빠뜨리지 않았는지 돌아보세요.'],
'공통수학2':['함수식을 정리해도 처음의 정의역은 남겨 두세요. 약분하면서 제외할 값을 놓치기 쉬워요.','식과 그래프를 함께 보세요. 접하거나 교점 수가 바뀌는 경계에서 등호를 포함할지 확인하세요.'],
'대수':['로그의 밑과 진수에 붙는 조건을 식 옆에 적어 두세요. 구한 해가 그 조건을 벗어날 수 있어요.','수열의 합에서 일반항을 구했다면 첫째 항에도 같은 식이 맞는지 따로 확인하세요.'],
'미적분Ⅰ':['도함수의 부호와 그래프가 오르내리는 구간을 함께 보세요. 부호가 바뀌는 지점이 중요해요.','닫힌 구간의 최댓값과 최솟값을 찾을 때 양 끝점의 함수값도 비교하세요.'],
'미적분Ⅱ':['합성함수는 안쪽 함수부터 표시해 보세요. 미분할 때 안쪽 함수의 도함수를 빠뜨리기 쉬워요.','정적분에서 변수를 바꾸면 적분 구간도 새 변수에 맞춰 바꿨는지 확인하세요.'],
'확률과 통계':['경우를 셀 때 순서를 바꾸면 다른 경우가 되는지 먼저 판단해 보세요.','조건부확률은 조건을 만족하는 경우만 남긴 뒤 그 안에서 비율을 구하세요.'],
'기하':['그림에 주어진 길이와 각을 표시하고, 좌표나 벡터로 옮긴 식과 대조해 보세요.','공간도형은 평면 그림에서 직각처럼 보여도 수직이라는 근거가 있는지 확인하세요.']
};
g.PlannerMathAdvice=(lane,block,m)=>{
 if(!['school','deep'].includes(lane.id)||m.fields?.internationalCalendar||m.referenceOnly?.includes(lane.id))return '';
 const row=advice[stage(block.stage)||stage(block.title)];
 return row?.[lane.id==='deep'?1:0]||'';
};
// Read current study only. A later block, printed unit number or book level
// cannot establish either current progress or mastery.
function currentTerm(selected,id,m){
 if(m.referenceOnly?.includes(id))return;
 const text=selected.find(v=>v.id===id)?.text||'';
 if(/마침|마친|완료|예정|확인 전/.test(text))return;
 const scope=m.mathScopes?.[id];
 if(!text||scope?.status==='done')return;
 const prefix=scope?.stage||text.split('·')[0].trim();
 if(!/^(초|중|고|[1-6]-|공통수학|미적분|대수|기하|확률|확통)/.test(prefix))return;
 const key=stage(prefix);
 return advice[key]?key:null;
}
function order(key){
 if(!key)return;
 const term=key.match(/^(중)?(\d)-(\d)$/);
 if(term)return (term[1]?12:0)+2*(+term[2]-1)+Number(term[3]);
 if(key.startsWith('공통수학'))return 18+Number(key.at(-1));
}
const name=k=>/^\d/.test(k)?'초'+k:k;
const observed={
 independent:'혼자 풀고 이유도 설명한다면, 이미 익숙한 유형의 반복은 줄이고 다음 개념에 시간을 쓰셔도 좋습니다.',
 conditions:'조건을 자주 놓친다고 하셨으니, 풀이를 고치기 전에 놓친 조건이 답을 어떻게 바꾸는지 아이에게 물어보세요.',
 concept:'공식의 뜻을 설명하기 어렵다면 심화 분량을 잠시 줄여 주세요. 교과 예제에서 왜 그 식을 썼는지 자기 말로 설명할 수 있을 때 다시 늘리면 됩니다.',
 approach:'풀이를 시작하기 어렵다면 해설을 보여 주기 전에 “주어진 조건으로 무엇을 먼저 알 수 있을까?”까지만 물어보세요. 첫 줄을 스스로 쓰는 게 중요합니다.',
 calculation:'풀이 방향이 맞고 계산에서 틀린다면 교과 전체를 다시 풀 필요는 없어요. 처음 틀린 줄을 찾아 같은 계산에서 실수가 반복되는지만 보세요.',
 help:'힌트로 푼 문제는 다음 날 해설을 덮고 다시 풀어 보세요. 혼자 시작할 수 있는지가 심화 분량을 늘릴 기준입니다.'
};
g.PlannerMathAdvice.overview=(m,selected)=>{
 if(m.fields?.internationalCalendar||m.grade==='pre')return '';
 const school=currentTerm(selected,'school',m),deep=currentTerm(selected,'deep',m);
 if(!school&&!deep)return '';
 const gap=order(school)-order(deep);
 let opening='';
 if(school&&deep){
  if(gap===1)opening=name(school)+' 교과로 새 개념을 배우면서 '+name(deep)+' 심화로 앞서 배운 내용을 다지고 있어요. 두 책의 진도를 맞추려고 심화를 서두르실 필요는 없습니다.';
  else if(gap>1)opening=name(school)+' 교과와 '+name(deep)+' 심화 사이에 여러 과정이 있어요. 심화 진도를 한꺼번에 따라잡으려 하실 필요는 없어요. 새 교과를 공부하다 앞에서 배운 내용이 헷갈릴 때 그 부분부터 돌아보세요.';
  else if(gap<0)opening=name(deep)+' 심화가 '+name(school)+' 교과보다 앞서 있어요. 어려운 문제에서 막힐 때는 아직 배우지 않은 개념이 필요한지 먼저 살펴주세요.';
  else if(school===deep)opening=name(school)+' 교과와 심화를 함께 하고 있어요. 교과 예제를 익혔다면 심화에서는 조건이 달라져도 같은 풀이를 쓸 수 있는지 살펴보세요.';
  else opening=name(school)+' 교과와 '+name(deep)+' 심화는 과목별로 공부 속도를 정하셔도 됩니다.';
 }else if(school)opening=name(school)+' 교과에서 새 진도를 나갈 때는 예제와 조금 다른 문제도 혼자 풀 수 있는지 보세요.';
 else opening=name(deep)+' 심화에서는 해설과 풀이가 달라도 아이가 자기 방법을 끝까지 설명할 수 있는지 들어보세요.';
 const specific=school==='3-2'&&deep==='3-1'
  ?'나눗셈 문장제에서는 계산을 맞히고도 나머지를 어떻게 해석할지 헷갈릴 수 있어요. 이때는 계산을 더 시키기보다 문제에서 무엇을 묻는지 아이 말로 들어 보세요.'
  :school?.startsWith('공통수학')&&deep?.startsWith('중')
  ?'고등 문제에서 풀이가 길어질 때는 식을 세우는 부분과 식을 정리하는 부분을 나눠 보세요. 식 정리에서만 막힌다면 중등에서 배운 부호와 괄호 처리부터 돌아보면 됩니다.'
  :'';
 const lane=m.lanes?.find(l=>l.id==='school');
 const next=school&&lane?.blocks?.find(b=>!b.completed&&b.start>0&&stage(b.stage||b.title)&&stage(b.stage||b.title)!==school);
 const transition=next?' '+name(stage(next.stage||next.title))+'로 넘어가기 전에는 아이가 어려워했던 응용 문제를 며칠 뒤에도 혼자 풀고 설명할 수 있는지 보세요.':'';
 const tip=observed[m.observation?.id]||(specific+transition).trim();
 return opening+(tip?' '+tip:'');
};
})(window);
