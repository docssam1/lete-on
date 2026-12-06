'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { forItem } = require('../levelup-review/problem-tips.js');

test('the same side lengths lead to different tips for area and median length', () => {
  const given = '삼각형 ABC에서 AB=13, AC=15, BC=14이다. ';
  assert.equal(forItem({ prompt: given + '삼각형 ABC의 넓이를 구하시오.' })?.id, 'heron');
  assert.equal(forItem({ prompt: given + '꼭짓점 A에서 그은 중선의 길이를 구하시오.' })?.id, 'median');
  assert.equal(forItem({ prompt: given + '가장 긴 변과 짧은 변의 길이의 차를 구하시오.' }), null);
});

test('Heron tip requires three admissible side lengths and triangle area as the target', () => {
  assert.equal(forItem({ prompt: '세 변의 길이가 각각 1, 2, 3인 삼각형의 넓이를 구하시오.' }), null);
  assert.equal(forItem({ prompt: '삼각형의 세 변의 길이가 각각 5, 6, 7이다. 삼각기둥의 부피를 구하시오.' }), null);
  assert.equal(forItem({ prompt: '삼각형의 넓이가 24이다. 세 변의 길이를 구하시오.' }), null);
  assert.equal(forItem({ prompt: '세 변의 길이가 각각 13, 14, 15인 삼각형의 넓이를 구한다.' })?.id, 'heron');
});

test('technical tips are not inferred merely from a broad unit title', () => {
  assert.equal(forItem({ unit: '유리수와 순환소수', prompt: '유한소수를 기약분수로 나타내시오.' }), null);
  assert.equal(forItem({ unit: '순환소수', prompt: '순환소수의 소수점 아래 20번째 자리의 숫자를 구하시오.' }), null);
  assert.equal(forItem({ prompt: '이차방정식의 서로 다른 두 실근 사이에 놓일 정수를 구하시오.' }), null);
  assert.equal(forItem({ prompt: '이차방정식이 서로 다른 두 실근을 갖는 a의 범위를 구하시오.' })?.id, 'discriminant');
});
