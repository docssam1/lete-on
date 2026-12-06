// GFIELD review diagrams, redrawn from the mathematical conditions of each problem.
// Each frame is independent. Changing language or moving back a step cannot leave later annotations on screen.
(function (root) {
  'use strict';
  const T = (ko, en, zh) => [ko, en, zh];
  const frame = (title, line) => ({title, line});
  const ink = '#173344', teal = '#006c65', mist = '#d9efeb', grey = '#526975', edge = '#9cadb5', gold = '#87570c';
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const txt = (x,y,s,size=20,fill=ink,weight=550,anchor='middle') =>
    '<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
  const ln = (x1,y1,x2,y2,c=ink,w=2,dash='') =>
    '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
  const rect = (x,y,w,h,fill,stroke='none',r=0,sw=1.8) =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const dot = (x,y,r,fill,stroke='none') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
  const path = (d,c=teal,w=2) => '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const fraction = (x,y,a,b) => txt(x,y-5,a,23,teal,680)+ln(x-17,y+1,x+17,y+1,teal)+txt(x,y+24,b,23,teal,680);
  const lidx = l => [0,1,2].includes(l)?l:0;
  const stageOf = (s,n) => Math.max(0,Math.min(n,Math.trunc(Number(s)||0)));
  const svg = (title,body) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 360" width="100%" role="img" aria-label="'+esc(title)+'" style="display:block;background:#fff;font-family:system-ui, sans-serif;font-variant-numeric:tabular-nums"><title>'+esc(title)+'</title>'+body+'</svg>';

  const aime1 = {
    program:'aime',year:2026,form:'II',number:1,answer:'178',result:'178',
    title:T('등차수열의 제10항','The tenth term','等差数列的第十项'),
    hint:T('4에서 24까지 같은 크기로 몇 번 움직이는 모습을 떠올려 보세요. 34에도 같은 간격으로 닿아야 해요.',
      'Imagine moving from 4 to 24 in equal jumps. The same jump size must also land on 34.',
      '从 4 出发，每次前进同样的距离。这样的步长要能到达 24，也能到达 34。'),
    idea:T('첫째항에서 다른 항까지의 차는 공차의 배수예요. 공차는 두 차의 공약수에서 찾을 수 있어요.',
      'The distance from the first term to any later term is a multiple of the common difference. Look for a common divisor of the two distances.',
      '数列中每一项与首项的差都是公差的倍数，所以可以从两个差的公因数中找公差。'),
    steps:[
      frame(T('첫째항에서 얼마나 떨어져 있을까?','Measure from the first term','从首项到这两项相差多少？'),
        T('4에서 24까지는 20, 4에서 34까지는 30이에요. 두 거리 모두 공차 d만큼씩 건너서 갈 수 있어야 해요.',
          'From 4 the two distances are 20 and 30. Each distance must contain a whole number of jumps of size d.',
          '从 4 到 24 相差 20，从 4 到 34 相差 30。这两段都要能走整数个长度为 d 的步子。')),
      frame(T('두 수의 공약수 찾기','Find the common divisors','找出两个数的公因数'),
        T('20과 30의 최대공약수는 10이에요. 가능한 공차는 10의 양의 약수인 1, 2, 5, 10이에요.',
          'The greatest common divisor of 20 and 30 is 10. Its positive divisors give every possible jump size.',
          '20 和 30 的最大公因数是 10。10 的所有正因数都是可行的步长。')),
      frame(T('9번 건너서 제10항 구하기','Take nine jumps to the tenth term','走九步到第十项'),
        T('첫째항 4에 공차를 아홉 번 더해요. 공차가 1, 2, 5, 10일 때 제10항은 차례로 13, 22, 49, 94예요.',
          'Starting at 4, add the common difference nine times. The four possible tenth terms are 13, 22, 49 and 94.',
          '从首项 4 开始，加九次公差。当公差分别是 1、2、5、10 时，第十项分别是 13、22、49、94。')),
      frame(T('네 수열의 제10항 더하기','Add the four tenth terms','把四个第十项相加'),
        T('각 수열에서 한 항씩 더하면 13 + 22 + 49 + 94 = 178이에요.',
          'Taking one tenth term from each sequence gives 13 + 22 + 49 + 94 = 178.',
          '从每个数列取第十项，相加得 13 + 22 + 49 + 94 = 178。'))]
  };
  aime1.draw = (st, lang) => {
    const s=stageOf(st,4), l=lidx(lang);
    let b='';
    if(s<2){
      b+=ln(60,173,448,173,ink,2.4)+path('M438 167l10 6-10 6',ink,2.4);
      for(let i=0;i<=30;i++)b+=ln(70+i*11,173-(i%5===0?7:3.5),70+i*11,173+(i%5===0?7:3.5),edge);
      for(const [x,num] of [[70,4],[290,24],[400,34]])b+=dot(x,173,6.5,teal)+txt(x,211,num,25);
      if(s===0)b+=txt(250,274,T('첫째항 4   ·   일정한 간격 d','First term 4   ·   Equal jumps of d','首项为 4，每一步长度为 d')[l],18,grey);
      if(s===1)b+=path('M70 151v-15h220v15')+txt(180,122,'24 − 4 = 20',21,teal,650)+path('M70 227v15h330v-15',gold)+txt(235,280,'34 − 4 = 30',21,gold,650);
    }else if(s===2){
      const labels=T(['20의 약수','30의 약수','공약수'],['Divisors of 20','Divisors of 30','Common divisors'],['20 的因数','30 的因数','公因数'])[l];
      const cols=[1,2,3,4,5,6,10,15,20,30], rows=[[1,2,4,5,10,20],[1,2,3,5,6,10,15,30],[1,2,5,10]];
      rows.forEach((arr,r)=>{const y=64+r*96;b+=txt(39,y,labels[r],17,r===2?teal:grey,650,'start');
        for(let i=0;i<10;i++){const val=cols[i],x=54+i*43;
          if(arr.includes(val)){const common=rows[2].includes(val);b+=rect(x-18,y+11,36,32,common?mist:'#f3f5f6',common?teal:'none',6,1)+txt(x,y+34,val,18,common?teal:ink,650);}
        }});
    }else{
      const a=[1,2,5,10], x=[99,200,301,402];
      b+=txt(250,68,'a₁₀ = 4 + 9d',31,ink,660);
      b+=txt(40,128,'d',21,grey,600);
      b+=txt(40,226,'a₁₀',21,grey,600);
      a.forEach((v,i)=>{b+=rect(x[i]-27,100,54,40,'#f0f4f5','none',7)+txt(x[i],128,v,21,ink,650)+ln(x[i],149,x[i],177,edge)+path('M'+(x[i]-4)+' 173l4 5 4-5',edge)+dot(x[i],219,25,mist)+txt(x[i],226,4+9*v,22,teal,700);});
      if(s===4)b+=path('M99 257v12h303v-12',teal)+txt(250,313,'13 + 22 + 49 + 94 = 178',24,teal,700);
    }
    return svg(s?aime1.steps[s-1].line[l]:aime1.title[l],b);
  };

  const amc6 = {
    program:'amc8',year:2026,form:'',number:6,answer:'E',result:'2/5',
    title:T('가장자리의 넓이','The area of a border','边缘地带的面积'),
    hint:T('띠를 따라 한 조각씩 세기 전에, 안쪽에 어떤 도형이 남는지 보세요.',
      'Look at the shape left inside the border before trying to add its pieces.',
      '先看去掉边缘后，中间剩下什么形状。'),
    idea:T('전체 넓이에서 안쪽 직사각형의 넓이를 빼면 가장자리 넓이를 구할 수 있어요.',
      'Subtract the inner rectangle from the whole field to find the border area.',
      '从整块田地的面积减去中间长方形的面积，就得到边缘地带的面积。'),
    steps:[
      frame(T('안쪽 직사각형의 두 변','Find the inner dimensions','求中间长方形的长和宽'),
        T('왼쪽과 오른쪽에서 1 m씩 빼면 가로는 8 m예요. 위아래에서도 1 m씩 빼면 세로는 6 m예요.',
          'Subtract 1 m at both ends of each dimension. The inner rectangle is 8 m by 6 m.',
          '左右各减去 1 m，长为 8 m。上下各减去 1 m，宽为 6 m。')),
      frame(T('가운데 넓이를 뺀 나머지','Subtract the middle','减去中间的面积'),
        T('전체 넓이는 80 m², 가운데 넓이는 48 m²예요. 둘의 차인 32 m²가 가장자리 넓이예요.',
          'The field covers 80 m² and the middle covers 48 m². Their difference, 32 m², is the border area.',
          '田地的总面积是 80 m²，中间是 48 m²。两者相差的 32 m² 就是边缘地带的面积。')),
      frame(T('전체에서 차지하는 비율','Find the fraction of the field','求占总面积的几分之几'),
        T('가장자리 넓이를 전체 넓이로 나눠요. 분자와 분모를 각각 16으로 나누어 기약분수로 나타내요.',
          'Divide the border area by the whole area. Divide the numerator and denominator by 16 to simplify.',
          '用边缘地带的面积除以总面积。把分子和分母都除以 16，化为最简分数。'))]
  };
  amc6.draw=(st,lang)=>{
    const s=stageOf(st,3),l=lidx(lang);
    const x=114,y=50,u=25;
    let b=rect(x,y,10*u,8*u,'#bde4dd',ink,0,2.5)+rect(x+u,y+u,8*u,6*u,'#fff',teal,0,1.8);
    b+=path('M114 42v-8h250v8',grey,1.6)+txt(239,25,'10 m',19,ink,600);
    b+=path('M374 50h8v200h-8',grey,1.6)+txt(410,157,'8 m',19,ink,600);
    if(s===0){
      b+=path('M104 51H88v24h16',teal)+txt(74,67,'1 m',17,teal,650,'end');
    }
    if(s===1){
      b+=path('M139 115v-6h200v6',teal)+txt(239,99,'8 m',19,teal,650);
      b+=path('M303 75h6v150h-6',teal)+rect(295,137,31,23,'white')+txt(311,154,'6 m',16,teal,650);
      b+=txt(155,300,'10 − 2 = 8',22,ink)+ln(250,281,250,305,edge,1)+txt(340,300,'8 − 2 = 6',22,ink);
    }
    if(s===2){
      b+=txt(239,159,'8 × 6 = 48 m²',23,ink,650);
      b+=txt(249,303,'10 × 8 − 48 = 32 m²',25,teal,670);
    }
    if(s===3){
      b+=path('M130 234l-25 36H55',teal)+txt(53,296,'32 m²',18,teal,650);
      b+=fraction(201,301,32,80)+txt(250,315,'=',27)+fraction(297,301,2,5);
    }
    return svg(s?amc6.steps[s-1].line[l]:amc6.title[l],b);
  };

  const amc22 = {
    program:'amc8',year:2026,form:'',number:22,answer:'A',result:'9',
    title:T('다섯 중앙값의 중앙값','The median of five medians','五个中位数的中位数'),
    hint:T('각 모둠을 작은 수부터 놓고 세 번째 자리에 표시해 보세요. 그 다섯 자리를 크기순으로 놓으면 M은 어디에 올까요?',
      'Order each group and mark its third spot. Where does M sit when those five marked values are ordered?',
      '把每组的数由小到大排列，标出第三个位置。将五个标出的数排序后，M 在哪里？'),
    idea:T('최솟값을 찾으려면 그보다 작은 값이 불가능한 까닭과, 그 값이 가능한 예를 모두 보여야 해요.',
      'A minimum needs two things. Rule out smaller values, then build a grouping that attains the bound.',
      '求最小值要说明两点：为什么不能更小，以及怎样分组可以达到这个值。'),
    steps:[
      frame(T('각 모둠의 세 번째 수 표시하기','Mark the third number in each group','标出每组的第三个数'),
        T('각 줄 안에서는 수가 작은 순서로 놓여 있어요. 다섯 줄을 중앙값이 작은 순서로 놓으면 세 번째 줄의 중앙값이 M이에요.',
          'Each row is in increasing order. Sort the rows by their medians. The third row now has median M.',
          '每行按从小到大的顺序排列，再按各行的中位数从小到大排列这五行。第三行的中位数就是 M。')),
      frame(T('M 이하인 수 세기','Count the entries at most M','数出不大于 M 的数'),
        T('위 세 줄에서 앞의 세 칸은 모두 M 이하예요. 서로 다른 양의 정수가 적어도 아홉 개이므로 M은 9보다 작을 수 없어요.',
          'The first three entries of each of the top three rows are at most M. Nine distinct positive integers must fit, so M cannot be below 9.',
          '前三行各自的前三个数都不大于 M，共有九个不同的正整数，因此 M 不会小于 9。')),
      frame(T('최솟값이 되는 모둠 만들기','Build groups that attain the bound','构造一组达到下限的分法'),
        T('그림처럼 나누면 중앙값은 3, 6, 9, 18, 23이에요. 그중 가운데 수가 9이므로 최솟값은 9예요.',
          'The grouping shown has medians 3, 6, 9, 18 and 23. The middle one is 9, so this bound is attained.',
          '如图分组，各行的中位数是 3、6、9、18、23。中间的数为 9，因此最小值是 9。'))]
  };
  amc22.draw=(st,lang)=>{
    const s=stageOf(st,3),l=lidx(lang),a=[[1,2,3,10,11],[4,5,6,12,13],[7,8,9,14,15],[16,17,18,19,20],[21,22,23,24,25]];
    let b='';
    if(s===0)b+=txt(229,37,T('다섯 모둠','Five groups','五组数')[l],21,ink,650);
    else b+=txt(251,37,T('각 줄의 중앙값','Median of each row','各行的中位数')[l],20,teal,650)+path('M251 44v14',teal);
    for(let r=0;r<5;r++)for(let c=0;c<5;c++){
      const x=97+c*77,y=82+r*43,median=s>=1&&c===2,small=s===2&&r<3&&c<3,focus=s>=1&&r===2&&c===2;
      b+=rect(x-27,y-15,54,32,focus?teal:small||median?mist:'#f2f5f6',small||median?teal:'#d6dee0',7,focus?2.4:1);
      if(s===3)b+=txt(x,y+8,a[r][c],19,focus?'#fff':median?teal:ink,median?720:530);
      else if(focus)b+=txt(x,y+7,'M',19,'#fff',700);
      else if(s===2&&small)b+=txt(x,y+6,'≤ M',15,teal,700);
      else b+=dot(x,y+1,median?4:2.8,median?teal:edge);
    }
    if(s===0)b+=txt(249,317,T('1부터 25까지, 한 칸에 한 수','Use each integer from 1 to 25 once','把 1 到 25 各填入一格')[l],17,grey);
    if(s===1)b+=txt(249,317,T('각 줄에서 작은 수부터 세 번째','Third smallest in each row','每行由小到大的第三个数')[l],17,grey);
    if(s===2)b+=txt(165,315,'3 × 3 = 9',24,teal,700)+ln(251,295,251,320,edge,1)+txt(329,315,'M ≥ 9',24,teal,700);
    if(s===3)b+=txt(249,315,'M = 9',27,teal,700);
    return svg(s?amc22.steps[s-1].line[l]:amc22.title[l],b);
  };

  root.GFIELDStudyScenes=Object.freeze({aime1,amc6,amc22});
})(typeof window==='undefined'?globalThis:window);
