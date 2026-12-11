"use strict";
const fs=require('node:fs'),path=require('node:path');
const names={
 'pre-algebra':[['Variables and expressions','字母与代数式'],['Equations and inequalities','方程与不等式'],['Rational number operations','有理数的四则运算'],['Ratios and proportional relationships','比与正比例关系']],
 'algebra-1':[['Expressions and equations','代数式与方程'],['Linear functions','一次函数'],['Systems and inequalities','联立方程与不等式'],['Laws of indices and polynomials','指数定律与多项式'],['Quadratic equations and functions','二次方程与二次函数']],
 geometry:[['Transformations, congruence and reasoning','变换、全等与论证'],['Similarity and right-triangle ratios','相似、直角三角形与三角比'],['Angles, chords, arcs and sectors','圆周角、弦、弧与扇形'],['Coordinate geometry and algebraic proofs','坐标几何与代数证明'],['Measurement, solids and modelling','测量、立体图形与建模']],
 'algebra-2':[['Polynomial structure and operations','多项式的结构与运算'],['Quadratic functions and equations','二次函数与方程'],['Rational expressions and functions','分式与有理函数'],['Exponential and logarithmic functions','指数函数与对数函数'],['Sequences, complex numbers and matrices','数列、复数与矩阵']],
 precalculus:[['Function structure and transformations','函数结构与变换'],['Polynomial and rational function graphs','多项式与有理函数图像'],['Exponential, logarithmic and sequence models','指数、对数与数列模型'],['Trigonometry and the unit circle','三角函数与单位圆'],['Vectors, complex numbers and polar coordinates','向量、复数与极坐标']]
};
const definitions=[['pre-algebra','Pre-Algebra','prealgebra','prealgebra-workbook'],['algebra-1','Algebra 1','algebra-1','algebra1-workbook'],['geometry','Geometry','geometry','geometry-workbook'],['algebra-2','Algebra 2','algebra-2','algebra2-workbook'],['precalculus','Precalculus','precalculus','precalculus-workbook']];
const diagnostics = {
  "pre-algebra": [
    { href: "./grade7-ns-a-mock-exam.html", title: { ko: "유리수 연산 진단", en: "Rational number operations check", "zh-Hans": "有理数运算诊断" } },
    { href: "./grade7-rp-a-mock-exam.html", title: { ko: "비례 관계 진단", en: "Proportional relationships check", "zh-Hans": "正比例关系诊断" } }
  ],
  "algebra-2": [
    { href: "https://docssam1.github.io/algebra2/", title: { ko: "Algebra 2 · 40문항 진단", en: "Algebra 2 · 40-question check", "zh-Hans": "Algebra 2 · 40题诊断" } }
  ]
};
const checks = require("../assessment/us-course-check-items.js");
for (const id of Object.keys(checks)) {
  diagnostics[id] = [{
    href: "./us-math-check.html?course=" + id,
    title: { ko: "과정 진단", en: "Course check", "zh-Hans": "课程诊断" }
  }];
}
const courses=definitions.map(([id,title,file,workbook])=>{const source=require('../curriculum/'+file+'-course.js');if(source.units.length!==names[id].length)throw Error('Unit label count changed '+id);return {id,title,diagnostics:diagnostics[id]||[],units:source.units.map((u,i)=>({id:u.id,title:{ko:u.title,en:names[id][i][0],'zh-Hans':names[id][i][1]},lessons:u.lessons.length,questions:u.lessons.reduce((n,l)=>n+l.practice.length,0),href:'./'+workbook+'.html?unit='+encodeURIComponent(u.id)+'&edition=student'}))};});
const content='(function(root){"use strict";root.GFIELDUSStudyCatalog=Object.freeze('+JSON.stringify(courses)+'.map(function(c){return Object.freeze(Object.assign({},c,{units:Object.freeze(c.units.map(Object.freeze))}));}));})(typeof window!=="undefined"?window:globalThis);\n';
const output=path.resolve(__dirname,'../curriculum/us-study-catalog.js');if(process.argv.includes('--check')){if(fs.readFileSync(output,'utf8')!==content)throw Error('US study catalog differs');}else fs.writeFileSync(output,content);console.log(courses.length+' courses, '+courses.reduce((n,c)=>n+c.units.length,0)+' units');
