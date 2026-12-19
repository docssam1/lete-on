(function () {
  "use strict";
  // Independent exercises. Round 2 asks for the justification of the same concept.
  window.GFIELDKMOPractice = {
    algebra: {
      ko: ["양수 x, y에 대하여 x + y = 14이다. xy의 최댓값을 구하여라.", "xy의 최댓값을 구하고, 등호가 성립하는 조건을 밝혀라.", ["(x − y)² ≥ 0에서 시작한다.", "196 = (x + y)² = (x − y)² + 4xy이므로 4xy ≤ 196이다.", "따라서 xy ≤ 49이다. x = y = 7이면 49가 되므로 최댓값은 49이다."]],
      en: ["Positive numbers x and y satisfy x + y = 14. Find the maximum of xy.", "Positive numbers x and y satisfy x + y = 14. Find the maximum of xy and justify when equality holds.", ["Start with (x − y)² ≥ 0.", "Since 196 = (x + y)² = (x − y)² + 4xy, we have 4xy ≤ 196.", "Thus xy ≤ 49. Taking x = y = 7 gives 49, so the maximum is 49."]],
      "zh-Hans": ["正数 x 和 y 满足 x + y = 14。求 xy 的最大值。", "正数 x 和 y 满足 x + y = 14。求 xy 的最大值，并说明何时取等号。", ["从 (x − y)² ≥ 0 入手。", "由 196 = (x + y)² = (x − y)² + 4xy，得 4xy ≤ 196。", "因此 xy ≤ 49。当 x = y = 7 时取到 49，所以最大值为 49。"]]
    },
    number: {
      ko: ["84의 배수인 가장 작은 양의 완전제곱수를 구하여라.", "84의 배수인 가장 작은 양의 완전제곱수를 구하고, 그보다 작은 값은 될 수 없음을 보여라.", ["84를 소인수분해하면 2² × 3 × 7이다.", "완전제곱수는 모든 소인수의 지수가 짝수이다. 따라서 2, 3, 7의 지수는 각각 적어도 2이다.", "2² × 3² × 7² = 1764이다. 1764가 실제로 84의 배수이고 완전제곱수이므로 최솟값이다."]],
      en: ["Find the least positive perfect square divisible by 84.", "Find the least positive perfect square divisible by 84 and prove it is the least.", ["Factor 84 as 2² × 3 × 7.", "Every prime exponent in a square is even. The exponents of 2, 3 and 7 must therefore each be at least 2.", "2² × 3² × 7² = 1764 is a square divisible by 84. Every such square must be a multiple of 1764, so it is the least."]],
      "zh-Hans": ["求能被 84 整除的最小正完全平方数。", "求能被 84 整除的最小正完全平方数，并证明它最小。", ["分解质因数得 84 = 2² × 3 × 7。", "完全平方数中每个质因数的指数都是偶数，所以 2、3、7 的指数都至少是 2。", "2² × 3² × 7² = 1764 是 84 的倍数，也是完全平方数。所有符合条件的数都是 1764 的倍数，所以它最小。"]]
    },
    geometry: {
      ko: ["삼각형 ABC에서 D는 AB의 중점, E는 AC의 중점이다. 삼각형 ABC의 넓이가 60일 때, 사각형 DBCE의 넓이를 구하여라.", "삼각형 ABC의 넓이가 60이다. AB와 AC의 중점 D, E에 대하여 사각형 DBCE의 넓이를 구하고, 넓이의 비가 일정한 이유를 설명하여라.", ["AD : AB = AE : AC = 1 : 2에 주목한다.", "두 변의 길이의 비가 같고 끼인각이 공통이므로 삼각형 ADE와 ABC는 닮음이다. 넓이의 비는 1 : 4이다.", "삼각형 ADE의 넓이는 60의 4분의 1인 15이다. 사각형 DBCE의 넓이는 60 − 15 = 45이다."]],
      en: ["D and E are the midpoints of AB and AC of triangle ABC. Its area is 60. Find the area of DBCE.", "D and E are the midpoints of AB and AC of triangle ABC. Its area is 60. Find the area of DBCE and explain why its ratio to the area of ABC is fixed.", ["The ratios AD : AB and AE : AC are both 1 : 2.", "The triangles share the included angle at A, so ADE and ABC are similar. Their area ratio is 1 : 4.", "The area of ADE is one quarter of 60, or 15. The area of DBCE is 60 − 15 = 45."]],
      "zh-Hans": ["D 和 E 分别是三角形 ABC 的 AB 和 AC 的中点。若 ABC 的面积是 60，求四边形 DBCE 的面积。", "D 和 E 分别是三角形 ABC 的 AB 和 AC 的中点。若 ABC 的面积是 60，求 DBCE 的面积，并说明它和 ABC 的面积比为什么固定。", ["AD : AB 和 AE : AC 都等于 1 : 2。", "两三角形的夹角 A 相同，所以 ADE 与 ABC 相似，面积比为 1 : 4。", "ADE 的面积是 60 的四分之一，即 15。DBCE 的面积是 60 − 15 = 45。"]]
    },
    counting: {
      ko: ["1부터 12까지의 정수에서 서로 다른 세 수를 고른다. 세 수의 합이 홀수인 경우의 수를 구하여라.", "1부터 12까지의 정수에서 서로 다른 세 수를 고른다. 합이 홀수일 조건을 설명하고 경우의 수를 구하여라.", ["합의 홀짝을 정하는 것은 고른 홀수의 개수이다.", "홀수가 1개인 경우 홀수는 6가지, 짝수 두 개는 6 × 5 ÷ 2 = 15가지이므로 90가지이다.", "홀수가 3개인 경우 6 × 5 × 4 ÷ 6 = 20가지이다. 두 경우는 겹치지 않으므로 110가지이다."]],
      en: ["Choose three distinct integers from 1 to 12. How many choices have an odd sum?", "Explain which choices from 1 to 12 give an odd sum, then count the three-element sets.", ["The parity of the sum depends on how many of the three integers are odd.", "With exactly one odd integer, there are 6 ways to choose it and 6 × 5 ÷ 2 = 15 ways to choose the evens, for 90 choices.", "With three odd integers there are 6 × 5 × 4 ÷ 6 = 20 choices. The cases are disjoint, so the total is 110."]],
      "zh-Hans": ["从 1 到 12 中选三个不同的整数。和为奇数的选法有多少种？", "说明从 1 到 12 选出的三个不同整数在什么条件下和为奇数，并求选法总数。", ["和的奇偶性由所选奇数的个数决定。", "恰选一个奇数时，有 6 种方法选奇数，6 × 5 ÷ 2 = 15 种方法选两个偶数，共 90 种。", "选三个奇数时有 6 × 5 × 4 ÷ 6 = 20 种。两种情况互不重叠，所以共有 110 种。"]]
    }
  };
}());
