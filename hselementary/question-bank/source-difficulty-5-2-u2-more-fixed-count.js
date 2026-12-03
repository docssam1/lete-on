// Grade 5 fraction multiplication, nine questions in each variation pool.
(function (root) {
  "use strict";
  const pools = root.HSE_DIFFICULTY_POOLS = root.HSE_DIFFICULTY_POOLS || {};
  const seq = (n, build) => Array.from({ length: n }, (_, i) => build(i));
  const fraction = (n,d) => `<span class="math-fraction" role="img" aria-label="${d}분의 ${n}"><span>${n}</span><span>${d}</span></span>`;
  function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
  const make = (text,answer,steps) => ({
    prompt: `<div data-four-up-balanced><p>${text}</p></div>`,
    answer, solution: `<ol>${steps.map(step => `<li>${step}</li>`).join("")}</ol>`
  });
  const add = (id,build,easy,hard) => {
    pools[`5-2-u2-${id}`] = { easy:easy.map(build),hard:hard.map(build) };
  };

  function travelDistance({ speed, first, second }) {
    const distance1 = speed*first/60;
    const speed2 = speed*3/4;
    const distance2 = speed2*(second || 0)/60;
    const given = first>=60 ? `${Math.floor(first/60)}시간 ${first%60}분` : `${first}분`;
    return make(second
      ? `자동차가 시속 ${speed} km로 ${given} 동안 달렸습니다. 이후 처음 빠르기의 ${fraction(3,4)}로 ${second}분 동안 더 달렸습니다. 달린 거리는 모두 몇 km인가요?`
      : `한 시간에 ${speed} km를 달리는 자동차가 있습니다. 같은 빠르기로 ${given} 동안 달리면 몇 km를 가나요?`,
      `${distance1+distance2}km`, [
        `${given}은 ${fraction(first,60)}시간입니다. 처음에 달린 거리는 ${speed}×${fraction(first,60)}=${distance1}(km)입니다.`,
        ...(second ? [`두 번째 빠르기는 시속 ${speed}×${fraction(3,4)}=${speed2} km입니다. ${second}분 동안 ${speed2}×${fraction(second,60)}=${distance2}(km)를 갑니다.`,
          `거리를 더하면 ${distance1}+${distance2}=${distance1+distance2}(km)입니다.`] : [])
      ]);
  }
  add("practice-6-distance-similar",travelDistance,
    seq(9,i=>({speed:48+12*i,first:[15,20,30,40,45,50,75,80,90][i]})),
    seq(9,i=>({speed:60+12*i,first:[15,20,25,30,35,40,45,50,55][i],second:20+20*(i%3)})));

  function threeGroups({ total, groups, visitors }) {
    const [staff, trade, school]=groups;
    const remaining=[total];
    for(const [n,d] of groups) remaining.push(remaining.at(-1)*(d-n)/d);
    const afterEach=remaining.slice(0,-1).map((count,i)=>count-remaining[i+1]);
    const text=visitors ? `행사 참가자는 ${total+visitors}명입니다. 그중 마을 밖에서 온 ${visitors}명을 제외한 주민을 조사했습니다.`
      : `마을 주민은 모두 ${total}명입니다.`;
    return make(`${text} 주민의 ${fraction(...staff)}은 회사원입니다. 회사원이 아닌 주민 중 ${fraction(...trade)}은 상인이고, 회사원도 상인도 아닌 주민 중 ${fraction(...school)}은 학생입니다. 세 집단 어디에도 속하지 않는 마을 주민은 몇 명인가요?`,
      `${remaining[3]}명`, [
        ...(visitors ? [`먼저 마을 주민을 세면 ${total+visitors}−${visitors}=${total}(명)입니다.`] : []),
        ...["회사원","상인","학생"].map((label,i)=>`${label}은 ${remaining[i]}×${fraction(...groups[i])}=${afterEach[i]}(명)입니다. 이들을 제외하면 ${remaining[i]}−${afterEach[i]}=${remaining[i+1]}(명)이 남습니다.`)
      ]);
  }
  add("practice-17-three-groups-similar",threeGroups,
    seq(9,i=>({total:96+48*i,groups:[[1,2],[1,3],[1,2]],visitors:0})),
    seq(9,i=>({total:360+180*i,groups:[[2,5],[1,4],[1+(i%2),3]],visitors:21+7*i})));

  function fractionalMultiples({ a,b,d,first,last }) {
    const step=d*a/gcd(b,d*a);
    const count=Math.floor(last/step)-Math.floor((first-1)/step);
    const range = `${fraction(first,d)}, ${fraction(first+1,d)}, …, ${fraction(last,d)}`;
    return make(`다음 수 중에서 ${fraction(a,b)}에 자연수를 곱한 값으로 나타낼 수 있는 것은 모두 몇 개인가요? ${range}`,
      `${count}개`, [
        `분자가 □인 수를 ${fraction("□",d)}로 놓습니다. ${fraction(a,b)}에 어떤 자연수를 곱한 수와 같다고 놓고, 양쪽에 ${b}×${d}를 곱합니다. 따라서 ${b}×□가 ${a*d}의 배수여야 합니다.`,
        `따라서 □는 ${step}의 배수입니다. ${first}부터 ${last}까지에서 ${step}의 배수를 세면 ${count}개입니다.`
      ]);
  }
  add("practice-20-source-faithful-similar",fractionalMultiples,
    seq(9,i=>({a:1+(i%2),b:[3,5,4,7,6,9,8,11,10][i],d:2*[3,5,4,7,6,9,8,11,10][i],first:1,last:28+7*i})),
    seq(9,i=>({a:[3,2,4,3,5,4,5,6,7][i],b:[5,7,9,8,12,11,13,17,15][i],
      d:[12,15,21,10,18,22,21,27,20][i],first:18+3*i,last:133+16*i})));

  function inequality({ n,d,upper,lower }) {
    const candidates=seq(Math.ceil(n*upper/d),i=>i+1).filter(k=>d*k<n*upper && (!lower || d*k>=n*lower));
    const result=candidates.join(", ");
    const expr=`${fraction(n,d)} × ${fraction(1,"□")}`;
    const condition=lower ? `${fraction(1,upper)} &lt; ${expr} ≤ ${fraction(1,lower)}` : `${expr} &gt; ${fraction(1,upper)}`;
    return make(`□에 들어갈 수 있는 자연수를 모두 구하세요.<span style="display:block;margin-top:.3em;white-space:nowrap">${condition}</span>`,
      result, [
        `가운데 곱은 ${fraction(n,`${d}×□`)}입니다. 분자를 ${n}으로 맞추면 ${fraction(1,upper)}은 ${fraction(n,n*upper)}입니다.`,
        `가운데 곱이 이 분수보다 크려면 가운데 분모 ${d}×□는 ${n*upper}보다 작아야 합니다.`,
        ...(lower ? [`${fraction(1,lower)}는 ${fraction(n,n*lower)}입니다. 가운데 곱이 이 분수 이하가 되려면 ${d}×□는 ${n*lower} 이상이어야 합니다.`] : []),
        `${lower ? "두 조건을" : "이 조건을"} 적용해 가능한 자연수를 쓰면 ${result}입니다.`
      ]);
  }
  add("practice-25-inequality-similar",inequality,
    seq(9,i=>({n:1,d:4+i,upper:(4+i)*(2+i)+1+(i%2)})),
    seq(9,i=>({n:2+i%3,d:7+i,upper:(7+i)*(5+i),lower:12+3*i})));

  function reducedProduct({ p,q,lowD,highD,lowN,highN }) {
    const denoms=seq(highD-lowD+1,i=>i+lowD).filter(d=>p%d===0);
    const nums=seq(highN-lowN+1,i=>i+lowN).filter(n=>n%q===0);
    const terms=denoms.flatMap(d=>nums.filter(n=>gcd(n,d)===1).map(n=>[n,d]));
    if(!terms.length)throw new Error("A valid reduced fraction is required");
    const result=terms.map(([n,d])=>`${n}/${d}`).join(", ");
    const nWhole=Math.floor(p/q),nRemain=p%q;
    const expr=`${nWhole} ${fraction(nRemain,q)}`;
    return make(`${expr}을 어떤 기약분수와 곱했더니 자연수가 되었습니다. 기약분수의 분모는 ${lowD} 이상 ${highD} 이하이고 분자는 ${lowN} 이상 ${highN} 이하입니다. 가능한 기약분수를 모두 구하세요.`,
      result, [
        `대분수를 가분수로 바꾸면 ${fraction(p,q)}입니다. 곱해서 자연수가 되려면 기약분수의 분모는 ${p}의 약수, 분자는 ${q}의 배수여야 합니다.`,
        `범위에 드는 분모는 ${denoms.join(", ")}, 분자는 ${nums.join(", ")}입니다.`,
        `분자와 분모의 공약수가 1뿐인 것만 남기면 ${terms.map(([n,d])=>fraction(n,d)).join(", ")}입니다.`
      ]);
  }
  add("practice-62-coprime-fractions-similar",reducedProduct,
    [[12,5],[14,3],[15,4],[16,7],[18,5],[20,3],[21,4],[22,5],[24,7]].map(([p,q],i)=>({p,q,lowD:p,highD:p+4+i%2,lowN:1,highN:q*3+1})),
    [[24,5],[30,7],[36,5],[40,7],[42,5],[45,7],[48,5],[54,7],[60,7]].map(([p,q],i)=>({p,q,lowD:7+i%3,highD:Math.floor(p/2),lowN:q+1,highN:q*(5+i%2)+1})));
})(typeof window !== "undefined" ? window : globalThis);
