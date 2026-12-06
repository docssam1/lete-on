import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { levels, validateLevels } from "./levels.js";
import { messages } from "./i18n.js";
import { minmaxMarkup } from "../../cube-town/minmax-print.js";

validateLevels();
const problems = levels.flatMap((level) => level.pool);
assert.equal(problems.length, 50);

// Independently enumerate bounded assignments, checking the three projections
// only at complete leaves. No use of the production DFS or its helper maxima.
function independentlySolve(p) {
  const cells = [];
  p.views.top.forEach((row,z) => row.forEach((value,x) => { if (value) cells.push([x,z]); }));
  const [width,depth] = p.board;
  const column = Array.from({length:width},(_,x)=>p.views.front.reduce((n,row)=>n+row[x],0));
  const rowMax = Array.from({length:depth},(_,z)=>p.views.side.reduce((n,row)=>n+row[depth-1-z],0));
  const map = Array.from({length:depth},()=>Array(width).fill(0));
  let min=Infinity,max=-Infinity,count=0;
  function walk(i,total) {
    if (i===cells.length) {
      if (!column.every((n,x)=>Math.max(...map.map(row=>row[x]))===n)
        || !rowMax.every((n,z)=>Math.max(...map[z])===n)) return;
      min=Math.min(min,total);max=Math.max(max,total);count++;
      return;
    }
    const [x,z]=cells[i];
    for (let h=1;h<=Math.min(column[x],rowMax[z]);h++) { map[z][x]=h;walk(i+1,total+h); }
    map[z][x]=0;
  }
  walk(0,0);
  return {min,max,count};
}

const source=readFileSync(new URL('./app.js',import.meta.url),'utf8');
const names=['activeSlots','enterNumber','clearInput','checkAnswer'];
const functions=names.map(name=>{
  const start=source.indexOf(`function ${name}(`);
  assert(start>=0);
  const end=source.indexOf('\nfunction ',start+1);
  return source.slice(start,end);
}).join('\n');
function play(p) {
  const state={solved:false,lang:'ko',inputTarget:p.mode==='range'?'max':'count',slotAnswers:{count:'',max:'',min:''},cellAnswers:new Map([['saved',3]]),wrongSlots:new Set(),wrongAttempts:0};
  const calls={completed:0};
  const context=vm.createContext({state,currentProblem:()=>p,isRangeMode:()=>p.mode==='range',
    renderNumberBoard(){},renderAnswerSlots(){},renderNumberPad(){},updateSum(){},updateTableStatus(){},
    footprintCells:()=>[],showToast(){},setGuide(){},text:(_,key)=>key,
    completeProblem(){state.solved=true;calls.completed++;}});
  vm.runInContext(functions,context);
  return {state,calls,...Object.fromEntries(names.map(name=>[name,context[name]]))};
}
for (const p of problems) {
  const own=independentlySolve(p);
  assert.deepEqual(own,{min:p.solutions.min,max:p.solutions.max,count:p.solutions.count},p.id);
  for (const [name,map] of [['min',p.solutions.minMap],['max',p.solutions.maxMap]]) {
    assert.equal(map.flat().reduce((a,b)=>a+b,0),own[name],p.id);
    assert(map.every((row,z)=>row.every((h,x)=>Number(h>0)===p.views.top[z][x])));
    assert(p.views.front.every((row,y)=>row.every((filled,x)=>filled===Number(map.some(r=>r[x]>p.height-1-y)))));
    assert(p.views.side.every((row,y)=>row.every((filled,c)=>filled===Number(map[p.board[1]-1-c].some(h=>h>p.height-1-y)))));
  }
  const run=play(p);
  for (const [slot,value] of Object.entries(p.answer)) {
    run.state.inputTarget=slot;
    for (const digit of String(value)) run.enterNumber(Number(digit));
  }
  assert.equal(run.calls.completed,1,p.id);
  assert.equal(run.state.wrongAttempts,0,`${p.id}: prefixes are not wrong attempts`);
  const wrong=play(p);
  for (const [slot,value] of Object.entries(p.answer)) wrong.state.slotAnswers[slot]=String(value);
  const wrongSlot=wrong.state.inputTarget;
  wrong.state.slotAnswers[wrongSlot]=String(p.answer[wrongSlot]+1);
  wrong.checkAnswer();
  assert.equal(wrong.calls.completed,0,`${p.id}: a wrong total must not complete`);
  assert.equal(wrong.state.wrongAttempts,1);
  assert(wrong.state.wrongSlots.has(wrongSlot));
  const edit=play(p);
  edit.state.slotAnswers={count:'23',max:'23',min:'11'};
  edit.clearInput();
  assert.equal(edit.state.slotAnswers[edit.state.inputTarget],'2');
  assert.equal(edit.state.slotAnswers.min,'11');
  assert.equal(edit.state.cellAnswers.get('saved'),3);
  edit.state.inputTarget='cell';edit.state.selectedKey='saved';edit.clearInput();
  assert(!edit.state.cellAnswers.has('saved'));
  const question=minmaxMarkup(p,0,false),answer=minmaxMarkup(p,0,true);
  assert(!question.includes('<text '),`${p.id}: no student table/helper answers`);
  assert(!question.includes('mm-equation'));
  assert.equal((question.match(/class="mm-table"/g)||[]).length,p.mode==='range'?2:1);
  assert.equal((answer.match(/class="mm-equation"/g)||[]).length,p.mode==='range'?2:1);
}
for (const locale of Object.values(messages)) assert(locale.clearOne && locale.worksheet);
console.log(JSON.stringify({status:'PASS',authoredProblems:50,independentProjectionSolver:true,inputPaths:50,eraseIsolation:true,studentAnswersHidden:true,teacherBothWitnesses:true,locales:4}));
