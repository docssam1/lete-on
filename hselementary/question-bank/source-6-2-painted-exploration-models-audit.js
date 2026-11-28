"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),crypto=require("node:crypto"),api=require("./source-6-2-painted-exploration-models.js");
const {evidenceDir}=require("./audit-evidence-path.js"),dir=evidenceDir("HSE_EXPLORATION_EVIDENCE_DIR","painted/exploration");
const cameraClose=(app,ev,up)=>{const sa=-app.v[up],se=-ev.v[up];assert(sa>0&&se>0);for(const k of ["u","v"]){assert.equal(app[k].length,ev[k].length);app[k].forEach((n,i)=>assert(Math.abs(n/sa-ev[k][i]/se)<=0.03,`camera ${k}[${i}] differs from the independent source fit`));}};// 2026-11-29: Mac 증거는 원본 그림에 선을 맞춰 카메라를 다시 구하므로, 단위(축척)를 맞춘 뒤 0.03 칸 안에서 같은지 본다.

const read=file=>JSON.parse(fs.readFileSync(path.join(dir,"independent",file),"utf8")),original=read("model.json"),r=read("result.json");
assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(dir,"independent/model.json"))).digest("hex"),r.modelFileSha256);
assert.equal(r.status.release,"locked");assert.equal(r.conclusions.originalOnlyUnique,false);assert.equal(r.conclusions.originalPlusGroundFilledOnlyUnique,false);assert.equal(r.conclusions.minimalStructuralRepair.candidateCount,1);
const initial=api.solve();assert.deepEqual(initial.sourceHeights,original.geometryFreeze.referenceHeightMapYFrontToBackXLeftToRight);assert.equal(initial.cells.length,44);assert.deepEqual(initial.histogram,r.witnesses[0].exteriorPaint.histogram);
for(let variant=0;variant<3;variant++){
  const m=api.solve(variant),occupied=new Set(m.cells.map(c=>c.join(","))),contacts=m.cells.reduce((n,c)=>n+[[1,0,0],[0,1,0],[0,0,1]].filter(d=>occupied.has(c.map((x,j)=>x+d[j]).join(","))).length,0);
  assert.equal(m.paintedFaces,6*m.cells.length-2*contacts);assert.equal(m.histogram.reduce((a,b)=>a+b,0),m.cells.length);assert.equal(m.histogram.reduce((n,count,faces)=>n+count*faces,0),m.paintedFaces);
  assert.equal(m.histogram[6],0);assert.equal(m.sourceHeights.flat().filter(Boolean).length,14);assert.equal(m.sourceConditionsClarified,true);assert.equal(m.originalAnswerDeterminate,false);assert.equal(m.originalSourceReleaseStatus,"locked");assert(m.conditionPolicy.allColumnTopsShown&&m.conditionPolicy.groundedColumns&&m.conditionPolicy.bottomFacesPainted);
  for(const [y,matrix]of m.layerGrids.entries())for(const row of m.colored.filter(c=>c.cell[1]===y))assert.equal(matrix[row.cell[2]][row.cell[0]],row.painted);
  assert.deepEqual(api.rendererModel(variant).cubes(m.heights),m.cells);assert.throws(()=>api.rendererModel(variant).cubes([]));
}
cameraClose(api.fittedCamera,{u:r.camera.coefficients.u.slice(1),v:r.camera.coefficients.v.slice(1)},2);for(const v of [-1,3,.5,"0",NaN])assert.throws(()=>api.solve(v));
console.log(JSON.stringify({status:"passed",variants:3,conditionalSourceAnswer:initial.histogram.slice(0,6),originalSourceLocked:true,sourceCells:44}));
