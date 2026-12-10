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

  // Legacy link for the first AIME II question. The shared paper registry supplies its worked diagram.
  const aime1 = {program:'aime',year:2026,form:'II',number:1};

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
