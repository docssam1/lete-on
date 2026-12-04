'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {render} = require('../shared/diagnostic-trend.js');

test('the chart uses a fixed score scale and the supplied cutoff', () => {
  const output = render([{label:'1회',score:0},{label:'2회',score:25},{label:'3회',score:50}], 50, 35);
  assert.match(output, /points="35,125 191\.5,73 348,21"/);
  assert.match(output, /class="trend-cut" x1="35" y1="52\.2"/);
  assert.match(output, /합격선 35\/50문항/);
});

test('invalid scores or fewer than two rounds do not render a misleading chart', () => {
  assert.equal(render([{label:'1회',score:32}],50,35),'');
  assert.equal(render([{label:'1회',score:32},{label:'2회',score:51}],50,35),'');
  assert.equal(render([null,{label:'2회',score:34}],50,35),'');
});

test('unknown cutoffs stay off the chart and label text is escaped', () => {
  const output = render([{label:'<1회>',score:20},{label:'2회',score:25}], 50);
  assert.doesNotMatch(output, /trend-cut|score-cut-key|<1회>/);
  assert.match(output, /&lt;1회&gt;/);
});
