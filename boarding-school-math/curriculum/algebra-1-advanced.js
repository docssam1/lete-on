(function(root,factory){const data=factory();if(typeof module==="object"&&module.exports)module.exports=data;if(root)root.GFIELDAlgebra1Advanced=data;})(typeof globalThis!=="undefined"?globalThis:this,function(){"use strict";return Object.freeze([
  {
    "unitId": "expressions-equations",
    "lesson": 1,
    "locales": {
      "ko": {
        "prompt": "놀이 공간 A는 입장료 6달러에 놀이기구 한 번당 2달러를 받아요. 놀이 공간 B는 입장료 없이 놀이기구 한 번당 3달러를 받아요. 놀이기구를 r번 탈 때의 비용을 A, B 각각 r에 관한 식으로 나타내세요. 그런 다음 r = 4, 6, 8일 때 두 비용을 구해 어느 쪽이 더 저렴한지 비교하세요. 마지막으로 r가 4 이상 8 이하의 정수일 때 두 비용이 같아지는 r의 값을 구하세요.",
        "answer": "A: 6 + 2r, B: 3r. r = 4일 때 A 14달러, B 12달러로 B가 더 저렴해요. r = 6일 때 둘 다 18달러예요. r = 8일 때 A 22달러, B 24달러로 A가 더 저렴해요. 두 비용이 같아지는 r는 6이에요.",
        "solution": "A는 고정 비용 6달러에 반복 비용 2r달러가 붙으므로 6 + 2r이에요. B는 고정 비용이 없고 한 번당 3달러이므로 3r이에요. r = 4를 대입하면 A는 6 + 8 = 14, B는 12예요. r = 6을 대입하면 A는 6 + 12 = 18, B는 18이에요. r = 8을 대입하면 A는 6 + 16 = 22, B는 24예요. 나머지 정수도 확인해요. r = 5이면 A 16, B 15이고, r = 7이면 A 20, B 21이라 같지 않아요. 따라서 4 이상 8 이하에서 값이 같은 경우는 r = 6뿐이에요. 횟수가 적을 때는 입장료가 없는 B가 유리하고, 횟수가 많아지면 한 번당 값이 낮은 A가 유리해져요.",
        "skill": "고정 비용과 반복 비용을 구분해 두 식을 세우고, 대입한 값을 비교해 해석하기"
      },
      "en": {
        "prompt": "Play area A charges a $6 entry fee plus $2 per ride. Play area B has no entry fee and charges $3 per ride. Write the cost of r rides at A and at B as expressions in r. Then find both costs for r = 4, 6 and 8 and compare which is cheaper. Finally, find the value of r at which the two costs are equal, for integers r from 4 to 8.",
        "answer": "A: 6 + 2r, B: 3r. When r = 4, A costs $14 and B costs $12, so B is cheaper. When r = 6, both cost $18. When r = 8, A costs $22 and B costs $24, so A is cheaper. The two costs are equal when r = 6.",
        "solution": "A has a fixed cost of $6 and a repeated cost of $2r, so the cost is 6 + 2r. B has no fixed cost and charges $3 per ride, so the cost is 3r. Substituting r = 4: A is 6 + 8 = 14 and B is 12. Substituting r = 6: A is 6 + 12 = 18 and B is 18. Substituting r = 8: A is 6 + 16 = 22 and B is 24. Check the other integers too. For r = 5, A is 16 and B is 15; for r = 7, A is 20 and B is 21, so they are not equal. So within 4 to 8, the costs are equal only when r = 6. For few rides, B (no entry fee) is better; for many rides, A (lower price per ride) is better.",
        "skill": "Distinguish fixed and repeated costs, write two expressions, and compare and interpret the substituted values"
      },
      "zhHans": {
        "prompt": "游乐区 A 收入场费 6 元,每玩一次游乐设施另收 2 元。游乐区 B 不收入场费,每玩一次收 3 元。请分别用含 r 的式子表示在 A、B 玩 r 次的费用。然后求 r = 4、6、8 时两处的费用,比较哪一边更便宜。最后,当 r 是 4 到 8 之间(含 4 和 8)的整数时,求两处费用相等时 r 的值。",
        "answer": "A:6 + 2r,B:3r。r = 4 时,A 为 14 元,B 为 12 元,B 更便宜。r = 6 时,两者都是 18 元。r = 8 时,A 为 22 元,B 为 24 元,A 更便宜。两处费用相等时 r 为 6。",
        "solution": "A 有 6 元的固定费用,再加每次 2 元的重复费用 2r 元,所以是 6 + 2r。B 没有固定费用,每次 3 元,所以是 3r。代入 r = 4:A 为 6 + 8 = 14,B 为 12。代入 r = 6:A 为 6 + 12 = 18,B 为 18。代入 r = 8:A 为 6 + 16 = 22,B 为 24。再检查其余整数。r = 5 时 A 为 16,B 为 15;r = 7 时 A 为 20,B 为 21,都不相等。所以在 4 到 8 之间,只有 r = 6 时两者相等。次数少时,没有入场费的 B 更划算;次数多时,每次价格较低的 A 更划算。",
        "skill": "区分固定费用与重复费用,列出两个式子,并比较和解释代入后的值"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 2,
    "locales": {
      "ko": {
        "prompt": "식 6 − 4a + 3(b + 2)를 읽고 다음에 답하세요. (1) 이 식은 몇 개의 항으로 이루어져 있고, 각 항은 무엇인가요? (2) 항 −4a의 계수와 인수를 말하세요. (3) 항 3(b + 2)에서 곱해지는 두 인수를 쓰고, 그중 괄호 안의 항을 말하세요. (4) a = 2, b = 1일 때 각 항의 값을 구한 뒤 식의 값을 구하세요.",
        "answer": "(1) 3개이고 6, −4a, 3(b + 2)예요. (2) 계수는 −4이고, 인수는 −4와 a예요. (3) 인수는 3과 (b + 2)이고, 괄호 안의 항은 b와 2예요. (4) 각 항의 값은 6, −8, 9이고 식의 값은 7이에요.",
        "solution": "(1) 항은 더하기와 빼기로 나뉘는 덩어리예요. 6 − 4a + 3(b + 2)는 6 + (−4a) + 3(b + 2)로 볼 수 있으므로 항은 6, −4a, 3(b + 2) 세 개예요. 괄호 안의 b + 2는 3과 곱해지는 한 덩어리이므로 이 식의 항을 셀 때는 따로 세지 않아요. (2) −4a는 −4와 a의 곱이에요. 문자 앞의 수가 계수이고 부호도 포함하므로 계수는 −4예요. 곱해지는 인수는 −4와 a예요. (3) 3(b + 2)는 3과 (b + 2)의 곱이므로 인수는 3과 (b + 2)예요. 괄호 안은 b + 2이고 더하기로 나뉘므로 항은 b와 2예요. (4) a = 2, b = 1을 대입해요. 첫째 항 6, 둘째 항 −4 × 2 = −8, 셋째 항 3 × (1 + 2) = 9예요. 세 값을 더하면 6 + (−8) + 9 = 7이에요.",
        "skill": "항·계수·인수를 구별하고 각 부분의 역할을 대입 계산으로 확인하기"
      },
      "en": {
        "prompt": "Read the expression 6 − 4a + 3(b + 2) and answer the following. (1) How many terms does this expression have, and what are they? (2) State the coefficient and the factors of the term −4a. (3) Write the two factors multiplied in the term 3(b + 2), and state the terms inside the brackets. (4) Find the value of each term when a = 2 and b = 1, and then find the value of the expression.",
        "answer": "(1) There are 3 terms: 6, −4a and 3(b + 2). (2) The coefficient is −4, and the factors are −4 and a. (3) The factors are 3 and (b + 2); the terms inside the brackets are b and 2. (4) The values of the terms are 6, −8 and 9, and the value of the expression is 7.",
        "solution": "(1) Terms are the parts separated by addition and subtraction. 6 − 4a + 3(b + 2) can be seen as 6 + (−4a) + 3(b + 2), so the terms are the three: 6, −4a and 3(b + 2). The b + 2 in brackets is multiplied by 3 as one unit, so it is not counted separately when counting the terms of this expression. (2) −4a is the product of −4 and a. The number in front of the variable is the coefficient, and it includes the sign, so the coefficient is −4. The factors are −4 and a. (3) 3(b + 2) is the product of 3 and (b + 2), so the factors are 3 and (b + 2). Inside the brackets is b + 2, which is separated by addition, so the terms are b and 2. (4) Substitute a = 2 and b = 1. The first term is 6, the second term is −4 × 2 = −8, and the third term is 3 × (1 + 2) = 9. Adding the three values gives 6 + (−8) + 9 = 7.",
        "skill": "Distinguish terms, coefficients and factors, and check the role of each part by substitution"
      },
      "zhHans": {
        "prompt": "阅读式子 6 − 4a + 3(b + 2),并回答下列问题。(1) 这个式子由几项组成?各项是什么?(2) 说出项 −4a 的系数和因式。(3) 写出项 3(b + 2) 中相乘的两个因式,并说出括号内的各项。(4) 当 a = 2、b = 1 时,求各项的值,再求这个式子的值。",
        "answer": "(1) 共 3 项,分别是 6、−4a、3(b + 2)。(2) 系数是 −4,因式是 −4 和 a。(3) 因式是 3 和 (b + 2);括号内的项是 b 和 2。(4) 各项的值是 6、−8、9,式子的值是 7。",
        "solution": "(1) 项是被加号和减号分开的各部分。6 − 4a + 3(b + 2) 可以看作 6 + (−4a) + 3(b + 2),所以项是 6、−4a、3(b + 2) 三项。括号内的 b + 2 是与 3 相乘的一个整体,所以数这个式子的项时不单独计算。(2) −4a 是 −4 与 a 的积。文字前面的数是系数,并且包含符号,所以系数是 −4。相乘的因式是 −4 和 a。(3) 3(b + 2) 是 3 与 (b + 2) 的积,所以因式是 3 和 (b + 2)。括号内是 b + 2,被加号分开,所以项是 b 和 2。(4) 代入 a = 2,b = 1。第一项是 6,第二项是 −4 × 2 = −8,第三项是 3 × (1 + 2) = 9。三个值相加:6 + (−8) + 9 = 7。",
        "skill": "区分项、系数和因式,并通过代入计算检验各部分的作用"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 3,
    "locales": {
      "ko": {
        "prompt": "수 n에 대한 세 문장이 있어요. (가) n에서 3을 뺀 수의 두 배, (나) n의 두 배에서 3을 뺀 수, (다) 3에서 n을 뺀 수의 두 배. (1) 세 문장을 각각 식으로 나타내세요. (2) n = 5일 때와 n = 3일 때 세 식의 값을 구하세요. (3) 민호는 \"n = 3일 때 (가)와 (다)의 값이 같으니 두 식은 같은 식이에요\"라고 했어요. 이 주장이 옳은지 판단하고 이유를 쓰세요.",
        "answer": "(1) (가) 2(n − 3), (나) 2n − 3, (다) 2(3 − n). (2) n = 5일 때 (가) 4, (나) 7, (다) −4이고, n = 3일 때 (가) 0, (나) 3, (다) 0이에요. (3) 옳지 않아요. n = 5일 때 (가)는 4, (다)는 −4로 값이 달라요.",
        "solution": "(1) (가)는 먼저 n에서 3을 빼고 그 결과를 두 배 하므로, 뺄셈을 먼저 하도록 괄호를 써서 2(n − 3)이에요. (나)는 n을 두 배 한 뒤 3을 빼므로 2n − 3이에요. (다)는 3에서 n을 빼는 순서이므로 3 − n이고, 그것의 두 배이니 2(3 − n)이에요. (2) n = 5이면 (가)는 2 × 2 = 4, (나)는 10 − 3 = 7, (다)는 2 × (−2) = −4예요. n = 3이면 (가)는 2 × 0 = 0, (나)는 6 − 3 = 3, (다)는 2 × 0 = 0이에요. (3) 한 값에서 같다고 해서 두 식이 같은 식인 것은 아니에요. n = 5처럼 값이 다른 경우가 하나라도 있으면 반례가 돼요. 또 n − 3과 3 − n은 빼는 순서가 달라 부호가 반대인 수이므로 두 식의 뜻이 달라요. 따라서 민호의 주장은 옳지 않아요.",
        "skill": "말로 된 연산 순서를 괄호로 나타내고, 한 값이 같다는 것만으로 식이 같다고 할 수 없음을 반례로 보이기"
      },
      "en": {
        "prompt": "Here are three statements about a number n. (A) Twice the number obtained by subtracting 3 from n. (B) 3 subtracted from twice n. (C) Twice the number obtained by subtracting n from 3. (1) Write each statement as an expression. (2) Find the values of the three expressions when n = 5 and when n = 3. (3) Minho said, \"When n = 3, (A) and (C) have the same value, so the two expressions are the same expression.\" Decide whether this claim is correct and give a reason.",
        "answer": "(1) (A) 2(n − 3), (B) 2n − 3, (C) 2(3 − n). (2) When n = 5: (A) 4, (B) 7, (C) −4. When n = 3: (A) 0, (B) 3, (C) 0. (3) It is not correct. When n = 5, (A) is 4 and (C) is −4, so the values differ.",
        "solution": "(1) For (A), first subtract 3 from n and then double the result, so brackets are used to do the subtraction first: 2(n − 3). For (B), double n and then subtract 3: 2n − 3. For (C), the order is 3 minus n, so it is 3 − n, and twice that is 2(3 − n). (2) When n = 5, (A) is 2 × 2 = 4, (B) is 10 − 3 = 7, and (C) is 2 × (−2) = −4. When n = 3, (A) is 2 × 0 = 0, (B) is 6 − 3 = 3, and (C) is 2 × 0 = 0. (3) Having the same value at one value of n does not make two expressions the same expression. If there is even one case with different values, such as n = 5, it is a counterexample. Also, n − 3 and 3 − n are numbers with opposite signs because the order of subtraction is different, so the two expressions mean different things. Therefore Minho's claim is not correct.",
        "skill": "Use brackets to show the order of operations in words, and use a counterexample to show that one equal value does not make expressions the same"
      },
      "zhHans": {
        "prompt": "关于数 n 有三个说法。(甲) n 减去 3 的差的两倍,(乙) n 的两倍减去 3,(丙) 3 减去 n 的差的两倍。(1) 分别用式子表示这三个说法。(2) 求 n = 5 和 n = 3 时三个式子的值。(3) 民浩说:“n = 3 时 (甲) 和 (丙) 的值相同,所以这两个式子是同一个式子。”判断这个说法是否正确,并写出理由。",
        "answer": "(1) (甲) 2(n − 3),(乙) 2n − 3,(丙) 2(3 − n)。(2) n = 5 时:(甲) 4,(乙) 7,(丙) −4;n = 3 时:(甲) 0,(乙) 3,(丙) 0。(3) 不正确。n = 5 时,(甲) 为 4,(丙) 为 −4,值不同。",
        "solution": "(1) (甲) 先用 n 减去 3,再把结果乘以 2,所以用括号表示先做减法:2(n − 3)。(乙) 先把 n 乘以 2,再减去 3,所以是 2n − 3。(丙) 顺序是 3 减去 n,所以是 3 − n,它的两倍是 2(3 − n)。(2) n = 5 时,(甲) 为 2 × 2 = 4,(乙) 为 10 − 3 = 7,(丙) 为 2 × (−2) = −4。n = 3 时,(甲) 为 2 × 0 = 0,(乙) 为 6 − 3 = 3,(丙) 为 2 × 0 = 0。(3) 在某一个值上相等,并不表示两个式子是同一个式子。只要有一个值使结果不同,例如 n = 5,就是反例。此外,n − 3 和 3 − n 的相减顺序不同,是符号相反的两个数,所以这两个式子的意思不同。因此民浩的说法不正确。",
        "skill": "用括号表示文字叙述中的运算顺序,并用反例说明一处值相等不能说明式子相同"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 4,
    "locales": {
      "ko": {
        "prompt": "수진이는 2(3x − 4) + 5x를 다음과 같이 정리했어요. 2(3x − 4) + 5x = 6x − 4 + 5x = 11x − 4. (1) 수진이의 풀이에서 틀린 곳을 찾아 이유와 함께 설명하세요. (2) 올바르게 정리한 식을 쓰세요. (3) x = 1을 대입해 처음 식, 수진이가 정리한 식, 올바르게 정리한 식의 값을 각각 구해 비교하세요.",
        "answer": "(1) 분배법칙을 쓸 때 2를 −4에 곱하지 않았어요. (2) 11x − 8 (3) 처음 식 3, 수진이의 식 7, 올바른 식 3이에요.",
        "solution": "(1) 괄호 앞의 수는 괄호 안 각 항에 곱해야 해요. 2(3x − 4)에서 2를 3x에만 곱하고 −4에는 곱하지 않았어요. 올바르게는 2 × 3x = 6x, 2 × (−4) = −8이에요. (2) 2(3x − 4) + 5x = 6x − 8 + 5x예요. 같은 문자가 곱해진 항끼리 계수를 더하면 6x + 5x = 11x이므로 11x − 8이에요. (3) x = 1일 때 처음 식은 2(3 − 4) + 5 = −2 + 5 = 3이에요. 수진이의 식은 11 − 4 = 7이에요. 올바른 식은 11 − 8 = 3이에요. 처음 식과 올바른 식은 값이 같고 수진이의 식은 달라요. 이는 수진이의 식이 처음 식과 동치가 아니라는 것을 보여 주는 반례예요.",
        "skill": "분배법칙 오류를 찾아 고치고 대입으로 동치 여부를 검산하기"
      },
      "en": {
        "prompt": "Sujin simplified 2(3x − 4) + 5x as follows. 2(3x − 4) + 5x = 6x − 4 + 5x = 11x − 4. (1) Find the mistake in Sujin's working and explain why it is wrong. (2) Write the correctly simplified expression. (3) Substitute x = 1 to find the values of the original expression, Sujin's simplified expression and the correctly simplified expression, and compare them.",
        "answer": "(1) When using the distributive law, she did not multiply 2 by −4. (2) 11x − 8 (3) The original expression gives 3, Sujin's expression gives 7, and the correct expression gives 3.",
        "solution": "(1) The number in front of the brackets must be multiplied by every term inside the brackets. In 2(3x − 4), she multiplied 2 only by 3x and not by −4. Correctly, 2 × 3x = 6x and 2 × (−4) = −8. (2) 2(3x − 4) + 5x = 6x − 8 + 5x. Adding the coefficients of the like terms gives 6x + 5x = 11x, so the result is 11x − 8. (3) When x = 1, the original expression is 2(3 − 4) + 5 = −2 + 5 = 3. Sujin's expression is 11 − 4 = 7. The correct expression is 11 − 8 = 3. The original and correct expressions have the same value, while Sujin's is different. This is a counterexample showing that Sujin's expression is not equivalent to the original expression.",
        "skill": "Find and correct a distributive-law error, and check equivalence by substitution"
      },
      "zhHans": {
        "prompt": "秀珍把 2(3x − 4) + 5x 化简如下。2(3x − 4) + 5x = 6x − 4 + 5x = 11x − 4。(1) 找出秀珍解法中的错误,并说明理由。(2) 写出正确化简后的式子。(3) 代入 x = 1,分别求原式、秀珍化简后的式子和正确化简后的式子的值,并比较。",
        "answer": "(1) 使用分配律时,没有把 2 乘以 −4。(2) 11x − 8 (3) 原式为 3,秀珍的式子为 7,正确的式子为 3。",
        "solution": "(1) 括号前的数必须乘以括号内的每一项。在 2(3x − 4) 中,她只把 2 乘以 3x,没有乘以 −4。正确应为 2 × 3x = 6x,2 × (−4) = −8。(2) 2(3x − 4) + 5x = 6x − 8 + 5x。把同类项的系数相加:6x + 5x = 11x,所以得 11x − 8。(3) x = 1 时,原式为 2(3 − 4) + 5 = −2 + 5 = 3。秀珍的式子为 11 − 4 = 7。正确的式子为 11 − 8 = 3。原式与正确的式子值相同,秀珍的式子则不同。这个反例说明秀珍的式子与原式并不等价。",
        "skill": "找出并改正分配律的错误,并通过代入检验式子是否等价"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 5,
    "locales": {
      "ko": {
        "prompt": "활동 A는 기본료 4달러에 한 번당 3달러이고, 활동 B는 기본료 10달러에 한 번당 2달러예요. 두 활동을 같은 횟수 n번 이용했을 때 낸 총 금액이 같았어요. (1) 이 조건을 나타내는 방정식을 세우고, 등식의 왼쪽과 오른쪽이 각각 무엇을 뜻하는지 쓰세요. (2) n = 4, 5, 6, 7을 각각 대입해 두 총 금액을 표로 비교하고 n의 값을 구하세요. (3) 그때의 총 금액을 구하고, 다른 n에서는 같아질 수 없는 이유를 설명하세요.",
        "answer": "(1) 4 + 3n = 10 + 2n이고, 왼쪽은 A를 n번 이용한 총 금액, 오른쪽은 B를 n번 이용한 총 금액이에요. (2) n = 6 (3) 총 금액은 22달러예요. n이 1 늘 때마다 A는 3달러, B는 2달러 늘어 차이가 1달러씩 줄어들므로 같아지는 때는 한 번뿐이에요.",
        "solution": "(1) n은 이용 횟수예요. A의 총 금액은 4 + 3n달러, B의 총 금액은 10 + 2n달러이고 두 값이 같으므로 4 + 3n = 10 + 2n이에요. (2) n = 4이면 A는 16, B는 18이에요. n = 5이면 A는 19, B는 20이에요. n = 6이면 A는 22, B는 22로 같아요. n = 7이면 A는 25, B는 24예요. 따라서 n = 6이에요. (3) 총 금액은 4 + 3 × 6 = 22, 10 + 2 × 6 = 22로 둘 다 22달러예요. 횟수가 1번 늘 때 A는 3달러, B는 2달러 늘어요. 그래서 B에서 A를 뺀 금액은 n = 4에서 2, n = 5에서 1, n = 6에서 0, n = 7에서 −1처럼 1씩 줄어요. 줄어드는 양이 일정하므로 0이 되는 때는 n = 6 한 번뿐이에요.",
        "skill": "두 수량이 같다는 조건으로 방정식을 세우고 양변의 뜻을 설명한 뒤 대입으로 해를 확인하기"
      },
      "en": {
        "prompt": "Activity A has a $4 base fee plus $3 per use, and activity B has a $10 base fee plus $2 per use. After using both activities the same number of times, n, the total amounts paid were equal. (1) Write the equation for this condition, and state what the left side and the right side of the equation each mean. (2) Substitute n = 4, 5, 6 and 7, compare the two totals in a table, and find the value of n. (3) Find the total amount at that point, and explain why the totals cannot be equal for any other n.",
        "answer": "(1) 4 + 3n = 10 + 2n. The left side is the total for using A n times, and the right side is the total for using B n times. (2) n = 6 (3) The total is $22. Each time n increases by 1, A increases by $3 and B by $2, so the difference shrinks by $1 each time; therefore the totals are equal only once.",
        "solution": "(1) n is the number of uses. The total for A is $(4 + 3n) and the total for B is $(10 + 2n). Since the two are equal, 4 + 3n = 10 + 2n. (2) When n = 4, A is 16 and B is 18. When n = 5, A is 19 and B is 20. When n = 6, A is 22 and B is 22, which are equal. When n = 7, A is 25 and B is 24. So n = 6. (3) The total is 4 + 3 × 6 = 22 and 10 + 2 × 6 = 22, so both are $22. When the number of uses goes up by 1, A goes up by $3 and B goes up by $2. So the amount for B minus the amount for A goes down by 1 each time: 2 at n = 4, 1 at n = 5, 0 at n = 6, −1 at n = 7. Since the decrease is constant, it equals 0 only once, at n = 6.",
        "skill": "Write an equation from an equal-quantities condition, explain the meaning of both sides, and check the solution by substitution"
      },
      "zhHans": {
        "prompt": "活动 A 的基本费用为 4 元,每次 3 元;活动 B 的基本费用为 10 元,每次 2 元。两个活动都使用相同的 n 次,所付的总金额相等。(1) 列出表示这个条件的方程,并写出等式左边和右边各表示什么。(2) 分别代入 n = 4、5、6、7,用表格比较两个总金额,并求出 n 的值。(3) 求此时的总金额,并说明为什么 n 取其他值时不可能相等。",
        "answer": "(1) 4 + 3n = 10 + 2n,左边是使用 A n 次的总金额,右边是使用 B n 次的总金额。(2) n = 6 (3) 总金额为 22 元。n 每增加 1,A 增加 3 元,B 增加 2 元,差距每次缩小 1 元,所以只有一次相等。",
        "solution": "(1) n 是使用次数。A 的总金额为 (4 + 3n) 元,B 的总金额为 (10 + 2n) 元,两者相等,所以 4 + 3n = 10 + 2n。(2) n = 4 时,A 为 16,B 为 18。n = 5 时,A 为 19,B 为 20。n = 6 时,A 为 22,B 为 22,相等。n = 7 时,A 为 25,B 为 24。所以 n = 6。(3) 总金额为 4 + 3 × 6 = 22,10 + 2 × 6 = 22,两者都是 22 元。使用次数每增加 1 次,A 增加 3 元,B 增加 2 元。所以 B 的金额减去 A 的金额每次减少 1:n = 4 时为 2,n = 5 时为 1,n = 6 时为 0,n = 7 时为 −1。减少的量固定,所以只有 n = 6 时才为 0,仅此一次。",
        "skill": "根据两个量相等的条件列方程,说明等式两边的意义,并通过代入验证解"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 6,
    "locales": {
      "ko": {
        "prompt": "다음은 5(x + 3) = 2x + 27을 푼 풀이입니다.\n\n1줄: 5x + 3 = 2x + 27\n2줄: 3x = 24\n3줄: x = 8\n\n(1) 처음으로 잘못된 줄을 찾고, 왜 잘못인지 설명하세요.\n(2) 올바르게 풀어 해를 구하고, 원래 식에 대입해 검산하세요.\n(3) x = 8이 원래 식의 해가 아님을 대입으로 보이세요.",
        "answer": "(1) 1줄 (2) x = 4 (3) x = 8이면 좌변 55, 우변 43으로 서로 다르다.",
        "solution": "(1) 5(x + 3)은 괄호 안의 두 항에 모두 5를 곱해야 하므로 5x + 15가 됩니다. 1줄에서 3에 5를 곱하지 않았으므로 1줄이 처음으로 틀린 곳입니다. 2줄과 3줄은 틀린 1줄을 바탕으로 한 계산이라 해를 보존하지 못합니다.\n(2) 5x + 15 = 2x + 27에서 양변에서 2x를 빼면 3x + 15 = 27입니다. 양변에서 15를 빼면 3x = 12이고, 양변을 3으로 나누면 x = 4입니다. 각 단계는 양변에 같은 연산을 했으므로 해가 바뀌지 않습니다. 검산: 좌변 5(4 + 3) = 35, 우변 2·4 + 27 = 35로 같습니다.\n(3) x = 8을 대입하면 좌변은 5(8 + 3) = 55, 우변은 2·8 + 27 = 43입니다. 55 ≠ 43이므로 x = 8은 해가 아닙니다.",
        "skill": "등식의 성질 적용, 분배법칙 오류 진단, 대입 검산"
      },
      "en": {
        "prompt": "Here is a solution to 5(x + 3) = 2x + 27.\n\nLine 1: 5x + 3 = 2x + 27\nLine 2: 3x = 24\nLine 3: x = 8\n\n(1) Find the first incorrect line and explain why it is wrong.\n(2) Solve correctly to find the solution, and check it by substituting into the original equation.\n(3) Show by substitution that x = 8 is not a solution of the original equation.",
        "answer": "(1) Line 1 (2) x = 4 (3) When x = 8, the left side is 55 and the right side is 43, which are different.",
        "solution": "(1) In 5(x + 3), 5 must be multiplied by both terms inside the brackets, giving 5x + 15. In line 1, 3 was not multiplied by 5, so line 1 is the first mistake. Lines 2 and 3 are calculated from the wrong line 1, so they do not preserve the solution.\n(2) From 5x + 15 = 2x + 27, subtracting 2x from both sides gives 3x + 15 = 27. Subtracting 15 from both sides gives 3x = 12, and dividing both sides by 3 gives x = 4. Each step applies the same operation to both sides, so the solution does not change. Check: the left side is 5(4 + 3) = 35 and the right side is 2·4 + 27 = 35, which are equal.\n(3) Substituting x = 8, the left side is 5(8 + 3) = 55 and the right side is 2·8 + 27 = 43. Since 55 ≠ 43, x = 8 is not a solution.",
        "skill": "Apply properties of equality, diagnose a distributive-law error, and check by substitution"
      },
      "zhHans": {
        "prompt": "下面是 5(x + 3) = 2x + 27 的一种解法。\n\n第 1 行:5x + 3 = 2x + 27\n第 2 行:3x = 24\n第 3 行:x = 8\n\n(1) 找出第一个出错的行,并说明为什么错。\n(2) 正确求解得出解,并代入原方程检验。\n(3) 通过代入说明 x = 8 不是原方程的解。",
        "answer": "(1) 第 1 行 (2) x = 4 (3) x = 8 时,左边为 55,右边为 43,两边不相等。",
        "solution": "(1) 5(x + 3) 要把 5 乘以括号内的两项,得 5x + 15。第 1 行中 3 没有乘以 5,所以第 1 行是第一个出错的地方。第 2 行和第 3 行是根据错误的第 1 行计算的,所以不能保持原方程的解。\n(2) 由 5x + 15 = 2x + 27,两边减去 2x,得 3x + 15 = 27。两边减去 15,得 3x = 12,两边除以 3,得 x = 4。每一步都对两边做相同的运算,所以解不会改变。检验:左边为 5(4 + 3) = 35,右边为 2·4 + 27 = 35,两边相等。\n(3) 代入 x = 8,左边为 5(8 + 3) = 55,右边为 2·8 + 27 = 43。因为 55 ≠ 43,所以 x = 8 不是解。",
        "skill": "运用等式的性质,诊断分配律的错误,并通过代入检验"
      }
    }
  },
  {
    "unitId": "expressions-equations",
    "lesson": 7,
    "locales": {
      "ko": {
        "prompt": "예산은 70달러입니다. 가입비 15달러를 내고, 수업을 한 번 들을 때마다 6달러를 냅니다. 수업을 p회 들은 뒤 남은 돈이 5달러 이상이 되게 하려고 합니다.\n(1) 조건을 p에 대한 부등식으로 나타내고 푸세요.\n(2) 이 문제에서 p로 가능한 가장 큰 값을 구하세요.\n(3) p = 8.5가 (1)의 부등식의 해인지, 이 상황에서 가능한 값인지 각각 답하세요.\n(4) (2)의 답에서 실제로 남는 돈을 구하고, 한 번 더 들으면 조건이 깨지는 것을 확인하세요.",
        "answer": "(1) 70 − (15 + 6p) ≥ 5, p ≤ 25/3 (2) 8 (3) 부등식의 해는 아니다(8.5 > 25/3). 이 상황에서도 불가능하다. (4) 8회이면 7달러가 남고, 9회이면 1달러가 남아 조건이 깨진다.",
        "solution": "(1) 남은 돈은 70 − (15 + 6p)이므로 70 − (15 + 6p) ≥ 5입니다. 정리하면 55 − 6p ≥ 5이고, 양변에서 55를 빼면 −6p ≥ −50입니다. 양변을 −6으로 나누면 부등호 방향이 바뀌어 p ≤ 25/3(약 8.33)입니다.\n(2) 수업 횟수는 0 이상의 정수여야 하므로 p는 0, 1, …, 8 중에서 고릅니다. 가장 큰 값은 8입니다.\n(3) 8.5는 25/3 ≈ 8.33보다 크므로 부등식의 해가 아닙니다. 횟수는 정수여야 하므로 이 상황에서도 불가능합니다.\n(4) p = 8이면 남는 돈은 70 − (15 + 48) = 7달러로 5 이상입니다. p = 9이면 70 − (15 + 54) = 1달러로 5 미만입니다.",
        "skill": "상황을 부등식으로 나타내기, 음수로 나눌 때 부등호 방향 바꾸기, 맥락에 맞는 정수해 선택"
      },
      "en": {
        "prompt": "The budget is $70. You pay a $15 joining fee and $6 for each lesson attended. You want the money left after p lessons to be at least $5.\n(1) Write the condition as an inequality in p and solve it.\n(2) Find the largest possible value of p in this problem.\n(3) Answer separately: is p = 8.5 a solution of the inequality in (1), and is it a possible value in this situation?\n(4) Find the money actually left for the answer to (2), and check that taking one more lesson breaks the condition.",
        "answer": "(1) 70 − (15 + 6p) ≥ 5, p ≤ 25/3 (2) 8 (3) It is not a solution of the inequality (8.5 > 25/3). It is also impossible in this situation. (4) With 8 lessons, $7 is left; with 9 lessons, $1 is left, so the condition is broken.",
        "solution": "(1) The money left is 70 − (15 + 6p), so 70 − (15 + 6p) ≥ 5. Simplifying gives 55 − 6p ≥ 5, and subtracting 55 from both sides gives −6p ≥ −50. Dividing both sides by −6 reverses the inequality sign, giving p ≤ 25/3 (about 8.33).\n(2) The number of lessons must be a non-negative integer, so p is chosen from 0, 1, …, 8. The largest value is 8.\n(3) Since 8.5 is greater than 25/3 ≈ 8.33, it is not a solution of the inequality. The number of lessons must be an integer, so it is also impossible in this situation.\n(4) When p = 8, the money left is 70 − (15 + 48) = $7, which is at least 5. When p = 9, it is 70 − (15 + 54) = $1, which is less than 5.",
        "skill": "Write a situation as an inequality, reverse the inequality sign when dividing by a negative, and choose an integer solution that fits the context"
      },
      "zhHans": {
        "prompt": "预算是 70 元。要先付 15 元的入会费,每上一次课付 6 元。希望上完 p 次课后剩下的钱至少有 5 元。\n(1) 把这个条件用含 p 的不等式表示,并求解。\n(2) 求这个问题中 p 可能取到的最大值。\n(3) 分别回答:p = 8.5 是 (1) 中不等式的解吗?在这个情境中它是可能的值吗?\n(4) 求 (2) 的答案对应实际剩下的钱,并验证再多上一次课就不满足条件。",
        "answer": "(1) 70 − (15 + 6p) ≥ 5,p ≤ 25/3 (2) 8 (3) 不是不等式的解(8.5 > 25/3)。在这个情境中也不可能。(4) 上 8 次课剩 7 元,上 9 次课剩 1 元,不满足条件。",
        "solution": "(1) 剩下的钱是 70 − (15 + 6p),所以 70 − (15 + 6p) ≥ 5。化简得 55 − 6p ≥ 5,两边减去 55,得 −6p ≥ −50。两边除以 −6,不等号方向改变,得 p ≤ 25/3(约 8.33)。\n(2) 上课次数必须是非负整数,所以 p 从 0、1、…、8 中选取。最大值是 8。\n(3) 8.5 大于 25/3 ≈ 8.33,所以不是不等式的解。次数必须是整数,所以在这个情境中也不可能。\n(4) p = 8 时,剩下的钱为 70 − (15 + 48) = 7 元,不小于 5。p = 9 时,为 70 − (15 + 54) = 1 元,小于 5。",
        "skill": "把情境写成不等式,除以负数时改变不等号方向,并选出符合情境的整数解"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 1,
    "locales": {
      "ko": {
        "prompt": "함수 f(x) = 2x − 5에 대해 다음을 답하세요.\n(1) f(4)를 구하세요.\n(2) f(x) = 9를 만족하는 입력 x를 구하세요.\n(3) f(1) + f(2)와 f(3)을 각각 구해 비교하세요. 이 결과로 'f(a + b) = f(a) + f(b)는 항상 성립한다'는 주장이 틀렸음을 설명하세요.\n(4) 입력 x = 4에 출력이 두 개 이상 대응할 수 있는지 함수의 뜻으로 답하세요.",
        "answer": "(1) 3 (2) 7 (3) f(1) + f(2) = −4, f(3) = 1이고 서로 다르다. (4) 없다. 입력 4에는 출력 3 하나만 대응한다.",
        "solution": "(1) f(4) = 2·4 − 5 = 3입니다.\n(2) 2x − 5 = 9에서 2x = 14이므로 x = 7입니다. 검산: f(7) = 14 − 5 = 9입니다.\n(3) f(1) = 2 − 5 = −3, f(2) = 4 − 5 = −1이므로 f(1) + f(2) = −4입니다. f(3) = 6 − 5 = 1입니다. a = 1, b = 2일 때 f(a + b) = 1이고 f(a) + f(b) = −4로 다르므로 반례가 됩니다. 따라서 그 주장은 항상 성립하지 않습니다.\n(4) 함수는 각 입력에 출력을 하나만 대응시킵니다. f(4)는 식으로 계산하면 항상 3 하나뿐입니다.",
        "skill": "함수 표기법 계산, 출력에서 입력 역추적, 반례로 주장 반박, 함수의 뜻"
      },
      "en": {
        "prompt": "For the function f(x) = 2x − 5, answer the following.\n(1) Find f(4).\n(2) Find the input x that satisfies f(x) = 9.\n(3) Find f(1) + f(2) and f(3) and compare them. Use this result to explain why the claim 'f(a + b) = f(a) + f(b) always holds' is wrong.\n(4) Answer, using the meaning of a function, whether the input x = 4 can correspond to two or more outputs.",
        "answer": "(1) 3 (2) 7 (3) f(1) + f(2) = −4 and f(3) = 1, which are different. (4) No. The input 4 corresponds to only one output, 3.",
        "solution": "(1) f(4) = 2·4 − 5 = 3.\n(2) From 2x − 5 = 9, 2x = 14, so x = 7. Check: f(7) = 14 − 5 = 9.\n(3) f(1) = 2 − 5 = −3 and f(2) = 4 − 5 = −1, so f(1) + f(2) = −4. f(3) = 6 − 5 = 1. For a = 1 and b = 2, f(a + b) = 1 but f(a) + f(b) = −4, which are different, so this is a counterexample. Therefore the claim does not always hold.\n(4) A function assigns exactly one output to each input. Calculating f(4) from the rule always gives just one value, 3.",
        "skill": "Evaluate function notation, work back from output to input, refute a claim with a counterexample, and use the meaning of a function"
      },
      "zhHans": {
        "prompt": "对于函数 f(x) = 2x − 5,回答下列问题。\n(1) 求 f(4)。\n(2) 求满足 f(x) = 9 的输入 x。\n(3) 分别求 f(1) + f(2) 和 f(3) 并比较。用这个结果说明“f(a + b) = f(a) + f(b) 总是成立”这一说法是错误的。\n(4) 根据函数的意义,回答输入 x = 4 是否可以对应两个或更多个输出。",
        "answer": "(1) 3 (2) 7 (3) f(1) + f(2) = −4,f(3) = 1,两者不同。(4) 不可以。输入 4 只对应一个输出 3。",
        "solution": "(1) f(4) = 2·4 − 5 = 3。\n(2) 由 2x − 5 = 9,得 2x = 14,所以 x = 7。检验:f(7) = 14 − 5 = 9。\n(3) f(1) = 2 − 5 = −3,f(2) = 4 − 5 = −1,所以 f(1) + f(2) = −4。f(3) = 6 − 5 = 1。当 a = 1,b = 2 时,f(a + b) = 1,而 f(a) + f(b) = −4,两者不同,所以这是一个反例。因此那个说法并不总是成立。\n(4) 函数对每个输入只对应一个输出。按式子计算 f(4),总是只得到一个值 3。",
        "skill": "计算函数记号的值,由输出反推输入,用反例反驳说法,并理解函数的意义"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 2,
    "locales": {
      "ko": {
        "prompt": "물통에 물이 40L 들어 있고, 물을 한 번 쓸 때마다 6L씩 줄어듭니다. 물을 쓴 횟수를 n이라 하고 남은 양을 R(n) = 40 − 6n(L)이라 합니다. 물은 한 번에 6L씩만 쓰고, 양이 모자라는 횟수는 쓸 수 없습니다.\n(1) 이 상황에서 가능한 입력 n의 값을 모두 쓰세요.\n(2) 가능한 출력(치역)을 모두 쓰세요.\n(3) R(n) = 15가 되는 n이 있는지 판단하세요.\n(4) R(7)을 식으로 계산하면 −2입니다. 이 값이 상황에서 왜 쓸 수 없는지 설명하세요.",
        "answer": "(1) 0, 1, 2, 3, 4, 5, 6 (2) 40, 34, 28, 22, 16, 10, 4 (3) 없다. (4) 남은 물이 음수가 될 수 없고, 6번 쓴 뒤 남은 4L로는 한 번 더 쓸 수 없기 때문이다.",
        "solution": "(1) 횟수 n은 0 이상의 정수이고 R(n) ≥ 0이어야 합니다. 40 − 6n ≥ 0에서 n ≤ 20/3(약 6.67)이므로 n은 0부터 6까지의 정수입니다.\n(2) 각 n에 대한 R(n)은 R(0) = 40, R(1) = 34, R(2) = 28, R(3) = 22, R(4) = 16, R(5) = 10, R(6) = 4입니다.\n(3) 40 − 6n = 15에서 6n = 25이므로 n = 25/6입니다. 정수가 아니므로 정의역에 속하지 않아 R(n) = 15가 되는 경우는 없습니다. 치역 목록에도 15가 없어 일치합니다.\n(4) 식에 7을 넣으면 −2가 나오지만 물의 양은 음수가 될 수 없습니다. 6번 쓰면 4L가 남아 6L가 필요한 일곱 번째 사용은 할 수 없습니다. 식에 넣을 수 있는 수가 모두 상황의 입력은 아닙니다.",
        "skill": "상황에 맞는 정의역·치역 정하기, 식의 값과 맥락의 가능성 구분"
      },
      "en": {
        "prompt": "A water tank holds 40 L of water, and each use of water reduces it by 6 L. Let n be the number of uses, and let the amount remaining be R(n) = 40 − 6n (L). Water is used only 6 L at a time, and a use that would need more water than is left cannot be made.\n(1) Write all possible input values of n in this situation.\n(2) Write all possible outputs (the range).\n(3) Decide whether there is an n for which R(n) = 15.\n(4) Calculating R(7) with the formula gives −2. Explain why this value cannot be used in the situation.",
        "answer": "(1) 0, 1, 2, 3, 4, 5, 6 (2) 40, 34, 28, 22, 16, 10, 4 (3) No. (4) The amount of water left cannot be negative, and the 4 L left after 6 uses is not enough for one more use.",
        "solution": "(1) The number of uses n is an integer that is at least 0, and R(n) ≥ 0 is required. From 40 − 6n ≥ 0, n ≤ 20/3 (about 6.67), so n is an integer from 0 to 6.\n(2) For each n, R(0) = 40, R(1) = 34, R(2) = 28, R(3) = 22, R(4) = 16, R(5) = 10, R(6) = 4.\n(3) From 40 − 6n = 15, 6n = 25, so n = 25/6. This is not an integer, so it is not in the domain, and R(n) = 15 never happens. This agrees with 15 not being in the list of the range.\n(4) Putting 7 into the formula gives −2, but an amount of water cannot be negative. After 6 uses, 4 L remain, so the seventh use, which needs 6 L, cannot be made. Not every number that can be put into the formula is an input in the situation.",
        "skill": "Determine the domain and range that fit a situation, and distinguish the value of a formula from what is possible in context"
      },
      "zhHans": {
        "prompt": "水桶里有 40 L 水,每用一次水就减少 6 L。设用水次数为 n,剩下的水量为 R(n) = 40 − 6n (L)。每次只用 6 L 水,水量不够的次数不能使用。\n(1) 写出这个情境中输入 n 所有可能的值。\n(2) 写出所有可能的输出(值域)。\n(3) 判断是否存在使 R(n) = 15 的 n。\n(4) 用式子计算 R(7) 得 −2。说明为什么这个值在情境中不能使用。",
        "answer": "(1) 0, 1, 2, 3, 4, 5, 6 (2) 40, 34, 28, 22, 16, 10, 4 (3) 不存在。(4) 剩下的水量不能为负,而且用 6 次后剩下的 4 L 不够再用一次。",
        "solution": "(1) 用水次数 n 是不小于 0 的整数,并且要求 R(n) ≥ 0。由 40 − 6n ≥ 0,得 n ≤ 20/3(约 6.67),所以 n 是 0 到 6 的整数。\n(2) 对每个 n,R(0) = 40,R(1) = 34,R(2) = 28,R(3) = 22,R(4) = 16,R(5) = 10,R(6) = 4。\n(3) 由 40 − 6n = 15,得 6n = 25,所以 n = 25/6。它不是整数,不属于定义域,所以不会出现 R(n) = 15。这与值域列表中没有 15 一致。\n(4) 把 7 代入式子得 −2,但水量不能为负。用 6 次后剩下 4 L,第七次需要 6 L,无法使用。能代入式子的数不一定都是情境中的输入。",
        "skill": "确定符合情境的定义域和值域,区分式子的值与情境中的可能性"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 3,
    "locales": {
      "ko": {
        "prompt": "휴대용 선풍기 배터리 잔량(%)이 사용 시간 h(시간)에 대해 B(h) = 90 − 12h로 줄어듭니다.\n(1) 기울기와 시작값을 단위와 함께 쓰고, 각각이 상황에서 뜻하는 바를 설명하세요.\n(2) B(3)을 구하세요.\n(3) 잔량이 30%가 되는 시각 h를 구하세요.\n(4) '기울기가 −12이므로 12시간 쓰면 배터리가 0%가 된다'는 말이 틀린 이유를 쓰고, 실제로 0%가 되는 시각을 구하세요.",
        "answer": "(1) 기울기 −12%/시간(한 시간마다 12%p씩 줄어듦), 시작값 90%(사용 전 잔량) (2) 54% (3) 5시간 (4) 0%가 되는 시각은 7.5시간이다.",
        "solution": "(1) y = mx + b 꼴에서 m = −12, b = 90입니다. 기울기는 시간이 1시간 늘 때 잔량이 12%p 줄어드는 비율이므로 단위는 %/시간입니다. 시작값은 h = 0일 때의 잔량 90%입니다.\n(2) B(3) = 90 − 36 = 54이므로 54%입니다.\n(3) 90 − 12h = 30에서 12h = 60이므로 h = 5입니다. 검산: B(5) = 90 − 60 = 30입니다.\n(4) 12는 한 시간에 줄어드는 양일 뿐 전체 사용 시간이 아닙니다. 시작값이 90%이므로 90 − 12h = 0에서 h = 7.5입니다. 12시간이면 B(12) = −54로 음수가 되어 의미가 없습니다. 따라서 이 모델의 입력 범위는 0 ≤ h ≤ 7.5입니다.",
        "skill": "기울기와 시작값의 단위·의미 해석, 방정식으로 입력 구하기, 모델의 유효 범위"
      },
      "en": {
        "prompt": "The battery level (%) of a portable fan decreases with usage time h (hours) as B(h) = 90 − 12h.\n(1) Write the slope and the starting value with units, and explain what each means in the situation.\n(2) Find B(3).\n(3) Find the time h at which the battery level is 30%.\n(4) Explain why the statement 'The slope is −12, so the battery reaches 0% after 12 hours of use' is wrong, and find the actual time when it reaches 0%.",
        "answer": "(1) The slope is −12 %/hour (it drops by 12 percentage points every hour), and the starting value is 90% (the level before use). (2) 54% (3) 5 hours (4) The battery reaches 0% at 7.5 hours.",
        "solution": "(1) In the form y = mx + b, m = −12 and b = 90. The slope is the rate at which the level drops by 12 percentage points for each 1-hour increase in time, so its unit is %/hour. The starting value is the level 90% at h = 0.\n(2) B(3) = 90 − 36 = 54, so 54%.\n(3) From 90 − 12h = 30, 12h = 60, so h = 5. Check: B(5) = 90 − 60 = 30.\n(4) 12 is only the amount lost per hour, not the total time of use. Since the starting value is 90%, 90 − 12h = 0 gives h = 7.5. At 12 hours, B(12) = −54, which is negative and meaningless. So the input range of this model is 0 ≤ h ≤ 7.5.",
        "skill": "Interpret the units and meaning of slope and starting value, solve an equation to find the input, and state the valid range of a model"
      },
      "zhHans": {
        "prompt": "便携式风扇的电池电量 (%) 随使用时间 h (小时) 按 B(h) = 90 − 12h 减少。\n(1) 写出斜率和初始值(含单位),并说明它们在情境中各表示什么。\n(2) 求 B(3)。\n(3) 求电量为 30% 时的时间 h。\n(4) 说明“斜率是 −12,所以用 12 小时电池就变成 0%”这句话为什么错,并求实际变成 0% 的时间。",
        "answer": "(1) 斜率为 −12 %/小时(每小时下降 12 个百分点),初始值为 90%(使用前的电量)。(2) 54% (3) 5 小时 (4) 电量变成 0% 的时间是 7.5 小时。",
        "solution": "(1) 在 y = mx + b 的形式中,m = −12,b = 90。斜率是时间每增加 1 小时电量下降 12 个百分点的比率,所以单位是 %/小时。初始值是 h = 0 时的电量 90%。\n(2) B(3) = 90 − 36 = 54,所以是 54%。\n(3) 由 90 − 12h = 30,得 12h = 60,所以 h = 5。检验:B(5) = 90 − 60 = 30。\n(4) 12 只是每小时减少的量,并不是总使用时间。由于初始值是 90%,90 − 12h = 0 得 h = 7.5。用 12 小时时,B(12) = −54,是负数,没有意义。所以这个模型的输入范围是 0 ≤ h ≤ 7.5。",
        "skill": "解释斜率和初始值的单位与意义,用方程求输入,并说明模型的有效范围"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 4,
    "locales": {
      "ko": {
        "prompt": "표 A는 x가 0, 2, 3, 6일 때 y가 각각 4, 10, 13, 22입니다. 표 B는 x가 0, 1, 2, 3일 때 y가 각각 1, 3, 7, 13입니다.\n(1) 표 A에서 x의 간격이 일정하지 않지만 일차 관계로 볼 수 있는지, 구간마다 1만큼 늘 때의 y의 변화량으로 확인하세요.\n(2) 표 A가 일차 관계이면 함수식을 쓰고, x = 5일 때의 y와 그 점의 좌표를 쓰세요.\n(3) 표 B는 일차 관계가 아님을 설명하세요.\n(4) 표 A의 그래프가 y축과 만나는 점의 좌표를 쓰세요.",
        "answer": "(1) 모든 구간에서 x가 1 늘 때 y가 3씩 늘어 일차 관계이다. (2) y = 3x + 4, (5, 19) (3) x가 1씩 늘 때 y의 변화량이 2, 4, 6으로 일정하지 않다. (4) (0, 4)",
        "solution": "(1) x가 0에서 2로 2 늘 때 y는 6 늘어 1당 3입니다. 2에서 3으로 1 늘 때 y는 3 늘어 1당 3입니다. 3에서 6으로 3 늘 때 y는 9 늘어 1당 3입니다. 구간 길이가 달라도 1당 변화량이 모두 3이므로 일차 관계입니다.\n(2) 기울기는 3이고, x = 0일 때 y = 4이므로 y = 3x + 4입니다. 검산: x = 2이면 10, x = 3이면 13, x = 6이면 22로 표와 모두 일치합니다. x = 5이면 y = 15 + 4 = 19이므로 점은 (5, 19)입니다.\n(3) 표 B에서 x가 1씩 늘 때 y는 2, 4, 6만큼 늘어 변화량이 일정하지 않으므로 일차 관계가 아닙니다.\n(4) x = 0일 때의 출력이 4이므로 y축과 만나는 점은 (0, 4)입니다.",
        "skill": "불규칙한 간격의 표에서 변화율 확인, 함수식과 좌표 연결, 일차가 아닌 표 판별"
      },
      "en": {
        "prompt": "In table A, when x is 0, 2, 3 and 6, y is 4, 10, 13 and 22 respectively. In table B, when x is 0, 1, 2 and 3, y is 1, 3, 7 and 13 respectively.\n(1) The spacing of x in table A is not constant. Check whether it can still be regarded as a linear relationship by finding the change in y for each increase of 1 in x in each interval.\n(2) If table A is a linear relationship, write the function rule, and write y when x = 5 and the coordinates of that point.\n(3) Explain that table B is not a linear relationship.\n(4) Write the coordinates of the point where the graph of table A meets the y-axis.",
        "answer": "(1) In every interval, y increases by 3 for each increase of 1 in x, so it is linear. (2) y = 3x + 4, (5, 19) (3) When x increases by 1 each time, the changes in y are 2, 4 and 6, which are not constant. (4) (0, 4)",
        "solution": "(1) When x goes from 0 to 2, an increase of 2, y increases by 6, which is 3 per 1. From 2 to 3, an increase of 1, y increases by 3, which is 3 per 1. From 3 to 6, an increase of 3, y increases by 9, which is 3 per 1. Although the interval lengths differ, the change per 1 is always 3, so it is linear.\n(2) The slope is 3, and y = 4 when x = 0, so y = 3x + 4. Check: x = 2 gives 10, x = 3 gives 13, and x = 6 gives 22, all matching the table. When x = 5, y = 15 + 4 = 19, so the point is (5, 19).\n(3) In table B, when x increases by 1, y increases by 2, 4 and 6, so the change is not constant and the relationship is not linear.\n(4) The output when x = 0 is 4, so the point where the graph meets the y-axis is (0, 4).",
        "skill": "Check the rate of change in a table with uneven spacing, connect the function rule and coordinates, and identify a non-linear table"
      },
      "zhHans": {
        "prompt": "表 A 中,当 x 为 0、2、3、6 时,y 分别为 4、10、13、22。表 B 中,当 x 为 0、1、2、3 时,y 分别为 1、3、7、13。\n(1) 表 A 中 x 的间隔不固定。通过求各区间 x 每增加 1 时 y 的变化量,检查它是否仍可看作一次关系。\n(2) 如果表 A 是一次关系,写出函数式,并写出 x = 5 时的 y 以及该点的坐标。\n(3) 说明表 B 不是一次关系。\n(4) 写出表 A 的图像与 y 轴相交的点的坐标。",
        "answer": "(1) 在所有区间中,x 每增加 1,y 都增加 3,所以是一次关系。(2) y = 3x + 4,(5, 19) (3) x 每增加 1,y 的变化量依次是 2、4、6,不固定。(4) (0, 4)",
        "solution": "(1) x 从 0 增加到 2,增加 2,y 增加 6,每 1 增加 3。从 2 到 3,增加 1,y 增加 3,每 1 增加 3。从 3 到 6,增加 3,y 增加 9,每 1 增加 3。虽然区间长度不同,但每 1 的变化量都是 3,所以是一次关系。\n(2) 斜率是 3,x = 0 时 y = 4,所以 y = 3x + 4。检验:x = 2 得 10,x = 3 得 13,x = 6 得 22,都与表一致。x = 5 时,y = 15 + 4 = 19,所以该点为 (5, 19)。\n(3) 表 B 中,x 每增加 1,y 依次增加 2、4、6,变化量不固定,所以不是一次关系。\n(4) x = 0 时的输出是 4,所以与 y 轴相交的点是 (0, 4)。",
        "skill": "在间隔不均匀的表中检查变化率,把函数式与坐标联系起来,并判别非一次关系的表"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 5,
    "locales": {
      "ko": {
        "prompt": "두 체험 A, B의 n회 이용 비용(달러)이 A(n) = 19 + 3n, B(n) = 6 + 5n입니다. n은 0 이상의 정수입니다.\n(1) 두 식의 값이 같아지는 n과 그때의 비용을 구하세요.\n(2) (1)의 값이 실제 이용 횟수로 가능한지 판단하세요.\n(3) n = 6과 n = 7에서 A, B의 비용을 각각 구해 어느 쪽이 더 싼지 쓰세요.\n(4) 몇 회 이상 이용해야 A가 더 싸지는지 쓰세요.",
        "answer": "(1) n = 6.5, 비용 38.5달러 (2) 횟수는 정수이므로 불가능하다. (3) n = 6: A 37, B 36으로 B가 싸다. n = 7: A 40, B 41로 A가 싸다. (4) 7회 이상",
        "solution": "(1) 19 + 3n = 6 + 5n에서 13 = 2n이므로 n = 6.5입니다. 이때 A(6.5) = 19 + 19.5 = 38.5, B(6.5) = 6 + 32.5 = 38.5로 같습니다. 교점은 (6.5, 38.5)입니다.\n(2) 이용 횟수는 정수여야 하므로 6.5회는 실제로 이용할 수 없습니다. 따라서 정수 횟수에서는 두 비용이 같아지는 경우가 없습니다.\n(3) n = 6이면 A = 19 + 18 = 37, B = 6 + 30 = 36이므로 B가 1달러 쌉니다. n = 7이면 A = 19 + 21 = 40, B = 6 + 35 = 41이므로 A가 1달러 쌉니다.\n(4) B의 기울기(5)가 A의 기울기(3)보다 크므로 교점 n = 6.5 앞에서는 B(시작값이 작음)가 싸고, 뒤에서는 A가 쌉니다. 정수 n에서 n ≤ 6이면 B가 싸고 n ≥ 7이면 A가 싸므로 7회 이상입니다.",
        "skill": "두 일차함수 비교, 교점의 의미와 맥락상 한계, 교점 전후 대소 판단"
      },
      "en": {
        "prompt": "The costs (in dollars) of using two experiences A and B n times are A(n) = 19 + 3n and B(n) = 6 + 5n. n is an integer that is at least 0.\n(1) Find the n at which the two expressions are equal, and the cost at that point.\n(2) Decide whether the value in (1) is possible as an actual number of uses.\n(3) Find the costs of A and B for n = 6 and n = 7, and state which is cheaper.\n(4) State from how many uses onward A becomes cheaper.",
        "answer": "(1) n = 6.5, cost $38.5 (2) The number of uses must be an integer, so it is not possible. (3) n = 6: A is 37 and B is 36, so B is cheaper. n = 7: A is 40 and B is 41, so A is cheaper. (4) 7 or more uses",
        "solution": "(1) From 19 + 3n = 6 + 5n, 13 = 2n, so n = 6.5. Then A(6.5) = 19 + 19.5 = 38.5 and B(6.5) = 6 + 32.5 = 38.5, which are equal. The intersection is (6.5, 38.5).\n(2) The number of uses must be an integer, so 6.5 uses cannot actually happen. So for integer numbers of uses, the two costs are never equal.\n(3) When n = 6, A = 19 + 18 = 37 and B = 6 + 30 = 36, so B is $1 cheaper. When n = 7, A = 19 + 21 = 40 and B = 6 + 35 = 41, so A is $1 cheaper.\n(4) The slope of B (5) is greater than the slope of A (3), so before the intersection at n = 6.5, B (with the smaller starting value) is cheaper, and after it, A is cheaper. For integer n, B is cheaper when n ≤ 6 and A is cheaper when n ≥ 7, so the answer is 7 or more.",
        "skill": "Compare two linear functions, interpret the intersection and its limits in context, and judge which is larger before and after the intersection"
      },
      "zhHans": {
        "prompt": "两种体验 A、B 使用 n 次的费用(元)分别为 A(n) = 19 + 3n,B(n) = 6 + 5n。n 是不小于 0 的整数。\n(1) 求两个式子的值相等时的 n 以及此时的费用。\n(2) 判断 (1) 中的值作为实际使用次数是否可能。\n(3) 分别求 n = 6 和 n = 7 时 A、B 的费用,并写出哪一个更便宜。\n(4) 写出使用至少多少次时 A 开始更便宜。",
        "answer": "(1) n = 6.5,费用 38.5 元 (2) 使用次数必须是整数,所以不可能。(3) n = 6:A 为 37,B 为 36,B 更便宜。n = 7:A 为 40,B 为 41,A 更便宜。(4) 7 次或以上",
        "solution": "(1) 由 19 + 3n = 6 + 5n,得 13 = 2n,所以 n = 6.5。此时 A(6.5) = 19 + 19.5 = 38.5,B(6.5) = 6 + 32.5 = 38.5,两者相等。交点为 (6.5, 38.5)。\n(2) 使用次数必须是整数,所以 6.5 次实际上不可能。因此在整数次数下,两种费用不会相等。\n(3) n = 6 时,A = 19 + 18 = 37,B = 6 + 30 = 36,B 便宜 1 元。n = 7 时,A = 19 + 21 = 40,B = 6 + 35 = 41,A 便宜 1 元。\n(4) B 的斜率 (5) 大于 A 的斜率 (3),所以在交点 n = 6.5 之前,B(初始值较小)更便宜,之后 A 更便宜。对整数 n,n ≤ 6 时 B 更便宜,n ≥ 7 时 A 更便宜,所以是 7 次或以上。",
        "skill": "比较两个一次函数,解释交点的意义及其在情境中的限制,并判断交点前后的大小"
      }
    }
  },
  {
    "unitId": "linear-functions",
    "lesson": 6,
    "locales": {
      "ko": {
        "prompt": "어떤 식물의 높이를 쟀더니 2주 뒤 14cm, 5주 뒤 23cm였습니다. 높이가 주마다 일정한 양씩 늘었다고 보고 모델을 세웁니다. w주 뒤 높이를 H(w)(cm)라 합니다.\n(1) 일정한 변화율을 단위와 함께 구하세요.\n(2) H(w)를 식으로 쓰고, 시작값(w = 0)이 뜻하는 바를 설명하세요.\n(3) 8주 뒤 높이를 구하세요.\n(4) 높이가 50cm가 되는 시점을 모델로 구하고, 이 값을 그대로 믿기 어려운 이유를 한 가지 쓰세요.",
        "answer": "(1) 3cm/주 (2) H(w) = 3w + 8, 시작값 8cm는 처음 측정 시점(0주)의 높이 (3) 32cm (4) 14주, 측정한 2~5주 범위를 벗어난 예측이기 때문이다.",
        "solution": "(1) 변화율은 (23 − 14) ÷ (5 − 2) = 3이므로 3cm/주입니다.\n(2) H(w) = 3w + b에 (2, 14)를 넣으면 14 = 6 + b이므로 b = 8이고 H(w) = 3w + 8입니다. 검산: H(5) = 23입니다. w = 0일 때 H(0) = 8이므로 시작값은 모델이 말하는 처음(0주) 높이 8cm입니다.\n(3) H(8) = 24 + 8 = 32이므로 32cm입니다.\n(4) 3w + 8 = 50에서 3w = 42이므로 w = 14입니다. 검산: H(14) = 42 + 8 = 50입니다. 이 값은 측정한 2~5주 범위에서 한참 벗어난 예측입니다. 식물은 계속 같은 속도로 자라지 않을 수 있으므로 일정한 비율이라는 가정이 14주까지 유지된다는 보장이 없습니다.",
        "skill": "두 자료로 일차 모델 만들기, 단위 해석, 모델 밖 예측의 한계"
      },
      "en": {
        "prompt": "The height of a plant was measured as 14 cm after 2 weeks and 23 cm after 5 weeks. Assume the height grew by a constant amount each week, and build a model. Let H(w) (cm) be the height after w weeks.\n(1) Find the constant rate of change with units.\n(2) Write H(w) as a formula, and explain what the starting value (w = 0) means.\n(3) Find the height after 8 weeks.\n(4) Using the model, find when the height is 50 cm, and give one reason why this value is hard to trust as it stands.",
        "answer": "(1) 3 cm/week (2) H(w) = 3w + 8; the starting value 8 cm is the height at the first measurement time (week 0). (3) 32 cm (4) 14 weeks; it is a prediction outside the measured range of weeks 2 to 5.",
        "solution": "(1) The rate of change is (23 − 14) ÷ (5 − 2) = 3, so 3 cm/week.\n(2) Put (2, 14) into H(w) = 3w + b: 14 = 6 + b, so b = 8 and H(w) = 3w + 8. Check: H(5) = 23. When w = 0, H(0) = 8, so the starting value is the height 8 cm at the start (week 0) according to the model.\n(3) H(8) = 24 + 8 = 32, so 32 cm.\n(4) From 3w + 8 = 50, 3w = 42, so w = 14. Check: H(14) = 42 + 8 = 50. This value is a prediction far outside the measured range of weeks 2 to 5. A plant may not keep growing at the same speed, so there is no guarantee that the assumption of a constant rate holds up to week 14.",
        "skill": "Build a linear model from two data points, interpret units, and recognise the limits of predicting outside the data"
      },
      "zhHans": {
        "prompt": "测量某种植物的高度,2 周后为 14 cm,5 周后为 23 cm。假设高度每周增加的量固定,据此建立模型。设 w 周后的高度为 H(w) (cm)。\n(1) 求固定的变化率,并写出单位。\n(2) 把 H(w) 写成式子,并说明初始值 (w = 0) 的意义。\n(3) 求 8 周后的高度。\n(4) 用模型求高度达到 50 cm 的时间,并写出一个不能直接相信这个值的理由。",
        "answer": "(1) 3 cm/周 (2) H(w) = 3w + 8,初始值 8 cm 是第一次测量时(第 0 周)的高度。(3) 32 cm (4) 14 周,因为这是超出所测范围(第 2 周到第 5 周)的预测。",
        "solution": "(1) 变化率为 (23 − 14) ÷ (5 − 2) = 3,所以是 3 cm/周。\n(2) 把 (2, 14) 代入 H(w) = 3w + b,得 14 = 6 + b,所以 b = 8,H(w) = 3w + 8。检验:H(5) = 23。w = 0 时,H(0) = 8,所以初始值是模型所说的起始(第 0 周)高度 8 cm。\n(3) H(8) = 24 + 8 = 32,所以是 32 cm。\n(4) 由 3w + 8 = 50,得 3w = 42,所以 w = 14。检验:H(14) = 42 + 8 = 50。这个值是远远超出所测范围(第 2 周到第 5 周)的预测。植物不一定会一直以同样的速度生长,所以不能保证变化率固定的假设能维持到第 14 周。",
        "skill": "用两个数据建立一次模型,解释单位,并认识超出数据范围预测的局限"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 1,
    "locales": {
      "ko": {
        "prompt": "직선 ℓ: y = 2x − 3과 직선 m: x + y = 9가 있어요.\n(1) 두 직선의 교점의 좌표를 구하세요.\n(2) 점 (5, 7)은 ℓ 위에 있지만 연립방정식 y = 2x − 3, x + y = 9의 해는 아니에요. 두 식에 각각 대입해 그 이유를 설명하세요.\n(3) \"한 직선 위의 점이면 그 점은 연립방정식의 해이다\"라는 말이 틀린 까닭을 (2)의 점을 반례로 들어 말하세요.",
        "answer": "(1) (4, 5)  (2) (5, 7)은 y = 2x − 3은 만족하지만 x + y = 9는 만족하지 않아요.  (3) 연립방정식의 해는 두 식을 모두 참으로 만들어야 하므로, 한 직선 위의 점이라도 다른 직선 위에 있지 않으면 해가 아니에요.",
        "solution": "(1) x + y = 9의 y 자리에 2x − 3을 넣으면 x + (2x − 3) = 9이므로 3x − 3 = 9, 3x = 12, x = 4예요. y = 2·4 − 3 = 5이므로 교점은 (4, 5)예요. 검산: 5 = 2·4 − 3 = 5 (참), 4 + 5 = 9 (참)이에요.\n(2) (5, 7)을 y = 2x − 3에 대입하면 7 = 2·5 − 3 = 7로 참이에요. x + y = 9에 대입하면 5 + 7 = 12 ≠ 9로 거짓이에요. 한 식만 참이므로 ℓ 위의 점이지만 m 위의 점은 아니고, 교점이 아니에요.\n(3) (5, 7)은 ℓ 위의 점이지만 m 위에 있지 않아 연립방정식의 해가 아니므로 그 말은 틀려요. 해는 두 식을 동시에 만족하는 순서쌍, 곧 두 그래프에 모두 있는 점이에요.",
        "skill": "연립방정식의 해를 두 식의 동시 만족과 그래프의 교점으로 연결하고, 반례로 해석하기"
      },
      "en": {
        "prompt": "There are a line ℓ: y = 2x − 3 and a line m: x + y = 9.\n(1) Find the coordinates of the intersection of the two lines.\n(2) The point (5, 7) is on ℓ but is not a solution of the system y = 2x − 3, x + y = 9. Substitute it into each equation to explain why.\n(3) Using the point in (2) as a counterexample, explain why the statement 'If a point is on one line, it is a solution of the system' is wrong.",
        "answer": "(1) (4, 5) (2) (5, 7) satisfies y = 2x − 3 but does not satisfy x + y = 9. (3) A solution of the system must make both equations true, so a point on one line is not a solution if it is not on the other line.",
        "solution": "(1) Putting 2x − 3 in place of y in x + y = 9 gives x + (2x − 3) = 9, so 3x − 3 = 9, 3x = 12 and x = 4. Then y = 2·4 − 3 = 5, so the intersection is (4, 5). Check: 5 = 2·4 − 3 = 5 (true), 4 + 5 = 9 (true).\n(2) Substituting (5, 7) into y = 2x − 3 gives 7 = 2·5 − 3 = 7, which is true. Substituting into x + y = 9 gives 5 + 7 = 12 ≠ 9, which is false. Only one equation is true, so the point is on ℓ but not on m, and it is not the intersection.\n(3) (5, 7) is a point on ℓ but is not on m, so it is not a solution of the system, which shows the statement is wrong. A solution is an ordered pair satisfying both equations at the same time, that is, a point on both graphs.",
        "skill": "Connect the solution of a system to satisfying both equations and to the intersection of graphs, and interpret using a counterexample"
      },
      "zhHans": {
        "prompt": "有直线 ℓ:y = 2x − 3 和直线 m:x + y = 9。\n(1) 求两条直线交点的坐标。\n(2) 点 (5, 7) 在 ℓ 上,但不是联立方程 y = 2x − 3,x + y = 9 的解。分别代入两个方程,说明原因。\n(3) 以 (2) 中的点为反例,说明“只要点在一条直线上,它就是联立方程的解”这句话为什么错。",
        "answer": "(1) (4, 5) (2) (5, 7) 满足 y = 2x − 3,但不满足 x + y = 9。(3) 联立方程的解必须使两个方程都成立,所以只在一条直线上而不在另一条直线上的点不是解。",
        "solution": "(1) 把 x + y = 9 中的 y 换成 2x − 3,得 x + (2x − 3) = 9,所以 3x − 3 = 9,3x = 12,x = 4。则 y = 2·4 − 3 = 5,所以交点是 (4, 5)。检验:5 = 2·4 − 3 = 5(成立),4 + 5 = 9(成立)。\n(2) 把 (5, 7) 代入 y = 2x − 3,得 7 = 2·5 − 3 = 7,成立。代入 x + y = 9,得 5 + 7 = 12 ≠ 9,不成立。只有一个方程成立,所以该点在 ℓ 上但不在 m 上,不是交点。\n(3) (5, 7) 是 ℓ 上的点,但不在 m 上,所以不是联立方程的解,这说明那句话是错的。解是同时满足两个方程的有序数对,也就是同时在两个图像上的点。",
        "skill": "把联立方程的解与同时满足两个方程及图像的交点联系起来,并用反例进行解释"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 2,
    "locales": {
      "ko": {
        "prompt": "연립방정식 3x − 2y = 4, y = x − 1을 푸는 과정에서 한 학생이 y = x − 1을 3x − 2y = 4에 대입해 3x − 2x − 1 = 4라고 썼고, x = 5, y = 4라고 답했어요.\n(1) 이 대입에서 잘못된 부분을 찾아 이유를 설명하세요.\n(2) 올바르게 대입해 연립방정식의 해를 구하고, 두 식에 대입해 검산하세요.\n(3) 학생의 답 (5, 4)가 해가 될 수 없음을 원래 식 하나에 대입해 보이세요.",
        "answer": "(1) y 자리에 x − 1 전체를 넣어야 하므로 2y는 2(x − 1)이 되어야 하는데 괄호 없이 써서 −2·(−1) = +2의 부호가 틀렸어요.  (2) (2, 1)  (3) 3·5 − 2·4 = 7 ≠ 4이므로 해가 아니에요.",
        "solution": "(1) y는 x − 1과 같은 수이므로 2y에 대입하면 2(x − 1)이에요. 학생은 2x − 1로 써서 −1에도 2를 곱해야 한다는 점을 놓쳤어요.\n(2) 3x − 2(x − 1) = 4이므로 3x − 2x + 2 = 4, x + 2 = 4, x = 2예요. y = 2 − 1 = 1이므로 해는 (2, 1)이에요. 검산: 3·2 − 2·1 = 6 − 2 = 4 (참), 1 = 2 − 1 (참)이에요.\n(3) (5, 4)를 3x − 2y = 4에 대입하면 15 − 8 = 7이고 4와 달라요. 또 y = x − 1에도 4 = 5 − 1 = 4로 참이지만, 한 식이 거짓이므로 연립방정식의 해가 아니에요.",
        "skill": "대입법에서 식 전체를 괄호로 대입하는 과정을 점검하고 검산하기"
      },
      "en": {
        "prompt": "In solving the system 3x − 2y = 4, y = x − 1, a student substituted y = x − 1 into 3x − 2y = 4, wrote 3x − 2x − 1 = 4, and answered x = 5, y = 4.\n(1) Find the mistake in this substitution and explain why.\n(2) Substitute correctly to find the solution of the system, and check by substituting into both equations.\n(3) Show, by substituting into one of the original equations, that the student's answer (5, 4) cannot be a solution.",
        "answer": "(1) The whole of x − 1 must replace y, so 2y should become 2(x − 1), but it was written without brackets, so the sign in −2·(−1) = +2 was wrong. (2) (2, 1) (3) 3·5 − 2·4 = 7 ≠ 4, so it is not a solution.",
        "solution": "(1) y equals x − 1, so substituting into 2y gives 2(x − 1). The student wrote 2x − 1 and missed that 2 must also multiply −1.\n(2) 3x − 2(x − 1) = 4, so 3x − 2x + 2 = 4, x + 2 = 4 and x = 2. Then y = 2 − 1 = 1, so the solution is (2, 1). Check: 3·2 − 2·1 = 6 − 2 = 4 (true), and 1 = 2 − 1 (true).\n(3) Substituting (5, 4) into 3x − 2y = 4 gives 15 − 8 = 7, which differs from 4. It is true in y = x − 1, since 4 = 5 − 1 = 4, but one equation is false, so it is not a solution of the system.",
        "skill": "Check the process of substituting a whole expression in brackets in the substitution method, and verify the answer"
      },
      "zhHans": {
        "prompt": "在解联立方程 3x − 2y = 4,y = x − 1 的过程中,一名学生把 y = x − 1 代入 3x − 2y = 4,写成 3x − 2x − 1 = 4,并回答 x = 5,y = 4。\n(1) 找出这个代入中的错误并说明理由。\n(2) 正确代入,求出联立方程的解,并代入两个方程检验。\n(3) 把学生的答案 (5, 4) 代入原来的一个方程,说明它不可能是解。",
        "answer": "(1) 必须把整个 x − 1 代入 y,所以 2y 应变成 2(x − 1),但他没有加括号,−2·(−1) = +2 的符号错了。(2) (2, 1) (3) 3·5 − 2·4 = 7 ≠ 4,所以不是解。",
        "solution": "(1) y 等于 x − 1,所以代入 2y 得 2(x − 1)。学生写成 2x − 1,忽略了 2 也要乘以 −1。\n(2) 3x − 2(x − 1) = 4,所以 3x − 2x + 2 = 4,x + 2 = 4,x = 2。则 y = 2 − 1 = 1,所以解是 (2, 1)。检验:3·2 − 2·1 = 6 − 2 = 4(成立),1 = 2 − 1(成立)。\n(3) 把 (5, 4) 代入 3x − 2y = 4,得 15 − 8 = 7,与 4 不同。它在 y = x − 1 中成立,因为 4 = 5 − 1 = 4,但有一个方程不成立,所以它不是联立方程的解。",
        "skill": "检查代入法中用括号代入整个式子的过程,并进行检验"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 3,
    "locales": {
      "ko": {
        "prompt": "연립방정식 2x + 3y = 12, 3x + 2y = 13이 있어요.\n(1) 한 변수의 계수를 같게 만든 뒤 두 식을 빼서 소거법으로 해를 구하세요.\n(2) 첫째 식에서 둘째 식을 뺀 −x + y = −1도 (1)에서 구한 해를 만족하는지 확인하세요.\n(3) 이 식을 둘째 식 대신 쓰고 첫째 식과 연립해도 같은 해가 나오는 이유를 설명하세요.",
        "answer": "(1) (3, 2)  (2) −3 + 2 = −1이므로 만족해요.  (3) 차 식은 첫째 식에서 둘째 식을 뺀 식이에요. 첫째 식 − 차 식으로 둘째 식을 다시 얻으므로 두 연립방정식의 해는 같아요.",
        "solution": "(1) 첫째 식에 3, 둘째 식에 2를 곱하면 6x + 9y = 36, 6x + 4y = 26이에요. 빼면 5y = 10이므로 y = 2예요. 2x + 3·2 = 12에서 2x = 6, x = 3이에요. 검산: 3·3 + 2·2 = 13 (참)이에요.\n(2) (3, 2)를 −x + y = −1에 대입하면 −3 + 2 = −1로 참이에요.\n(3) 차 식은 첫째 식에서 둘째 식을 뺀 식이므로 두 식을 모두 만족하는 해는 차 식도 만족해요. 반대로 첫째 식과 차 식을 만족하는 순서쌍이면 둘째 식 = 첫째 식 − 차 식이므로 둘째 식도 만족해요. 따라서 두 연립방정식은 같은 해를 가져요.",
        "skill": "계수를 맞춰 소거하고 변형된 식이 해를 보존하는 이유를 설명하기"
      },
      "en": {
        "prompt": "There is the system 2x + 3y = 12, 3x + 2y = 13.\n(1) Make the coefficient of one variable the same, then subtract the two equations to solve by elimination.\n(2) Check whether −x + y = −1, obtained by subtracting the second equation from the first, also satisfies the solution found in (1).\n(3) Explain why using this equation in place of the second equation and combining it with the first equation gives the same solution.",
        "answer": "(1) (3, 2) (2) −3 + 2 = −1, so it is satisfied. (3) The difference equation is the first equation minus the second. Subtracting the difference equation from the first recovers the second equation, so the two systems have the same solution.",
        "solution": "(1) Multiply the first equation by 3 and the second by 2 to get 6x + 9y = 36 and 6x + 4y = 26. Subtracting gives 5y = 10, so y = 2. From 2x + 3·2 = 12, we get 2x = 6 and x = 3. Check: 3·3 + 2·2 = 13, which is true.\n(2) Substituting (3, 2) into −x + y = −1 gives −3 + 2 = −1, which is true.\n(3) The difference equation is the first equation minus the second, so any solution of both equations also satisfies their difference. Conversely, if an ordered pair satisfies the first equation and the difference equation, then the second equation equals the first equation minus the difference equation. It therefore satisfies the second equation too, so the two systems have the same solution.",
        "skill": "Eliminate by matching coefficients and explain why a transformed equation preserves the solution"
      },
      "zhHans": {
        "prompt": "有联立方程 2x + 3y = 12,3x + 2y = 13。\n(1) 使其中一个变量的系数相同,再把两个方程相减,用消元法求解。\n(2) 检验第一个方程减去第二个方程得到的 −x + y = −1 是否也满足 (1) 中求得的解。\n(3) 说明为什么用这个方程代替第二个方程,与第一个方程联立,也能得到同样的解。",
        "answer": "(1) (3, 2) (2) −3 + 2 = −1,因此满足。(3) 差方程是第一个方程减去第二个方程。用第一个方程减去差方程,可还原第二个方程,所以两个联立方程的解相同。",
        "solution": "(1) 第一个方程乘以 3,第二个方程乘以 2,得 6x + 9y = 36 和 6x + 4y = 26。相减得 5y = 10,所以 y = 2。由 2x + 3·2 = 12,得 2x = 6,所以 x = 3。检验:3·3 + 2·2 = 13,成立。\n(2) 把 (3, 2) 代入 −x + y = −1,得 −3 + 2 = −1,成立。\n(3) 差方程是第一个方程减去第二个方程,所以同时满足两个方程的解也满足它们的差。反过来,如果一个数对同时满足第一个方程和差方程,那么第二个方程等于第一个方程减去差方程,因此也满足第二个方程。所以两个联立方程有相同的解。",
        "skill": "配凑系数进行消元,并说明变形后的方程为什么保持解不变"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 4,
    "locales": {
      "ko": {
        "prompt": "연필 2자루와 공책 3권의 가격은 11달러이고, 연필 4자루와 공책 1권의 가격은 7달러예요. 연필 한 자루의 가격을 p달러, 공책 한 권의 가격을 n달러라고 해요.\n(1) 두 조건을 연립방정식으로 나타내고 p, n을 구하세요.\n(2) 연필 5자루와 공책 2권의 가격을 구하세요.\n(3) 구한 값이 가격이라는 맥락에 맞는지 설명하세요.",
        "answer": "(1) 2p + 3n = 11, 4p + n = 7이고 p = 1, n = 3  (2) 11달러  (3) 두 값이 모두 양수이고 두 조건을 모두 만족하므로 가격으로 알맞아요.",
        "solution": "(1) 연필 2자루와 공책 3권에서 2p + 3n = 11, 연필 4자루와 공책 1권에서 4p + n = 7이에요. 둘째 식에서 n = 7 − 4p이고 첫째 식에 대입하면 2p + 3(7 − 4p) = 11, 2p + 21 − 12p = 11, −10p = −10이므로 p = 1이에요. n = 7 − 4 = 3이에요. 검산: 2·1 + 3·3 = 11 (참), 4·1 + 3 = 7 (참)이에요.\n(2) 5·1 + 2·3 = 5 + 6 = 11이므로 11달러예요.\n(3) 가격은 0보다 커야 하는데 p = 1, n = 3은 모두 양수이고 두 조건에 맞아요.",
        "skill": "상황에서 미지수를 정해 연립방정식을 세우고 해와 활용 값을 맥락에 맞게 해석하기"
      },
      "en": {
        "prompt": "2 pencils and 3 notebooks cost $11, and 4 pencils and 1 notebook cost $7. Let p dollars be the price of one pencil and n dollars the price of one notebook.\n(1) Write the two conditions as a system of equations and find p and n.\n(2) Find the cost of 5 pencils and 2 notebooks.\n(3) Explain whether the values found make sense as prices.",
        "answer": "(1) 2p + 3n = 11, 4p + n = 7, and p = 1, n = 3 (2) $11 (3) Both values are positive and satisfy both conditions, so they are suitable as prices.",
        "solution": "(1) From 2 pencils and 3 notebooks, 2p + 3n = 11; from 4 pencils and 1 notebook, 4p + n = 7. From the second equation, n = 7 − 4p; substituting into the first gives 2p + 3(7 − 4p) = 11, 2p + 21 − 12p = 11, −10p = −10, so p = 1. Then n = 7 − 4 = 3. Check: 2·1 + 3·3 = 11 (true), 4·1 + 3 = 7 (true).\n(2) 5·1 + 2·3 = 5 + 6 = 11, so $11.\n(3) A price must be greater than 0, and p = 1 and n = 3 are both positive and fit both conditions.",
        "skill": "Define unknowns from a situation, write a system of equations, and interpret the solution and the derived value in context"
      },
      "zhHans": {
        "prompt": "2 支铅笔和 3 本笔记本的价钱是 11 元,4 支铅笔和 1 本笔记本的价钱是 7 元。设一支铅笔的价钱为 p 元,一本笔记本的价钱为 n 元。\n(1) 把两个条件写成联立方程,并求 p 和 n。\n(2) 求 5 支铅笔和 2 本笔记本的价钱。\n(3) 说明所求的值作为价钱是否合理。",
        "answer": "(1) 2p + 3n = 11,4p + n = 7,p = 1,n = 3 (2) 11 元 (3) 两个值都是正数,并且都满足两个条件,所以适合作为价钱。",
        "solution": "(1) 由 2 支铅笔和 3 本笔记本,得 2p + 3n = 11;由 4 支铅笔和 1 本笔记本,得 4p + n = 7。由第二个方程得 n = 7 − 4p,代入第一个方程,得 2p + 3(7 − 4p) = 11,2p + 21 − 12p = 11,−10p = −10,所以 p = 1。则 n = 7 − 4 = 3。检验:2·1 + 3·3 = 11(成立),4·1 + 3 = 7(成立)。\n(2) 5·1 + 2·3 = 5 + 6 = 11,所以是 11 元。\n(3) 价钱必须大于 0,p = 1 和 n = 3 都是正数,并且符合两个条件。",
        "skill": "根据情境设未知数,列出联立方程,并结合情境解释解及应用所得的值"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 5,
    "locales": {
      "ko": {
        "prompt": "부등식 −2 \u003c 5 − 3x ≤ 8을 풀어 보세요.\n(1) 해를 부등식과 구간으로 나타내세요.\n(2) 해에 속하는 정수의 개수를 구하세요.\n(3) x = −1과 x = 7/3을 각각 대입해 경계가 해에 포함되는지 확인하세요.",
        "answer": "(1) −1 ≤ x \u003c 7/3, 구간 [−1, 7/3)  (2) 4개 (−1, 0, 1, 2)  (3) x = −1은 포함, x = 7/3은 포함하지 않아요.",
        "solution": "(1) 각 변에서 5를 빼면 −7 \u003c −3x ≤ 3이에요. 각 변을 −3으로 나누면 부등호 방향이 바뀌어 7/3 > x ≥ −1이고, 이는 −1 ≤ x \u003c 7/3이에요. 구간으로는 [−1, 7/3)이에요.\n(2) 7/3은 약 2.33이므로 해에 속하는 정수는 −1, 0, 1, 2로 4개예요.\n(3) x = −1이면 5 − 3(−1) = 8이고 8 ≤ 8이 참이므로 포함돼요. x = 7/3이면 5 − 7 = −2이고 −2 \u003c −2가 거짓이므로 포함되지 않아요.",
        "skill": "음수로 나눌 때 부등호 방향을 바꾸고 구간·경계 포함 여부를 대입으로 검증하기"
      },
      "en": {
        "prompt": "Solve the inequality −2 \u003c 5 − 3x ≤ 8.\n(1) Write the solution as an inequality and as an interval.\n(2) Find the number of integers in the solution.\n(3) Substitute x = −1 and x = 7/3 to check whether each boundary is included in the solution.",
        "answer": "(1) −1 ≤ x \u003c 7/3, interval [−1, 7/3) (2) 4 integers (−1, 0, 1, 2) (3) x = −1 is included, and x = 7/3 is not included.",
        "solution": "(1) Subtracting 5 from each part gives −7 \u003c −3x ≤ 3. Dividing each part by −3 reverses the inequality signs, giving 7/3 > x ≥ −1, which is −1 ≤ x \u003c 7/3. As an interval, it is [−1, 7/3).\n(2) 7/3 is about 2.33, so the integers in the solution are −1, 0, 1 and 2, which makes 4.\n(3) When x = −1, 5 − 3(−1) = 8, and 8 ≤ 8 is true, so it is included. When x = 7/3, 5 − 7 = −2, and −2 \u003c −2 is false, so it is not included.",
        "skill": "Reverse the inequality signs when dividing by a negative, and verify the interval and whether boundaries are included by substitution"
      },
      "zhHans": {
        "prompt": "解不等式 −2 \u003c 5 − 3x ≤ 8。\n(1) 把解用不等式和区间表示。\n(2) 求解中包含的整数的个数。\n(3) 分别代入 x = −1 和 x = 7/3,检验边界是否包含在解中。",
        "answer": "(1) −1 ≤ x \u003c 7/3,区间 [−1, 7/3) (2) 4 个(−1、0、1、2) (3) x = −1 包含在内,x = 7/3 不包含在内。",
        "solution": "(1) 各部分减去 5,得 −7 \u003c −3x ≤ 3。各部分除以 −3,不等号方向改变,得 7/3 > x ≥ −1,即 −1 ≤ x \u003c 7/3。用区间表示为 [−1, 7/3)。\n(2) 7/3 约为 2.33,所以解中的整数是 −1、0、1、2,共 4 个。\n(3) x = −1 时,5 − 3(−1) = 8,8 ≤ 8 成立,所以包含。x = 7/3 时,5 − 7 = −2,−2 \u003c −2 不成立,所以不包含。",
        "skill": "除以负数时改变不等号方向,并通过代入检验区间及边界是否包含"
      }
    }
  },
  {
    "unitId": "systems-inequalities",
    "lesson": 6,
    "locales": {
      "ko": {
        "prompt": "체육 시간에 농구공 x개와 배구공 y개를 사려고 해요. 농구공은 한 개에 4달러, 배구공은 한 개에 3달러이고, 조건은 4x + 3y ≤ 30, x ≥ 3, y ≥ 2예요. x, y는 정수예요.\n(1) 세 부등식이 각각 무엇을 뜻하는지 말하세요.\n(2) (3, 6), (5, 4), (4, 4)가 가능한 구매인지 각각 판정하세요.\n(3) 가능한 y의 최댓값과 그때의 x를 구하세요.",
        "answer": "(1) 총 비용이 30달러 이하, 농구공은 3개 이상, 배구공은 2개 이상  (2) (3, 6) 가능, (5, 4) 불가능, (4, 4) 가능  (3) y의 최댓값은 6이고 x = 3",
        "solution": "(1) 4x + 3y는 총 비용이므로 30달러를 넘지 않아요. x ≥ 3은 농구공을 3개 이상, y ≥ 2는 배구공을 2개 이상 산다는 뜻이에요.\n(2) (3, 6): 12 + 18 = 30 ≤ 30이고 3 ≥ 3, 6 ≥ 2이므로 경계선 위의 점이며 가능해요. (5, 4): 20 + 12 = 32 > 30이므로 불가능해요. (4, 4): 16 + 12 = 28 ≤ 30이고 4 ≥ 3, 4 ≥ 2이므로 가능해요.\n(3) x ≥ 3이면 4x ≥ 12이므로 3y ≤ 30 − 4x ≤ 18, 곧 y ≤ 6이에요. y = 6이려면 4x + 18 ≤ 30에서 x ≤ 3이므로 x = 3뿐이에요. 따라서 y의 최댓값은 6, 이때 x = 3이에요.",
        "skill": "여러 제약 조건을 동시에 만족하는 점을 판정하고 경계 포함과 최댓값을 해석하기"
      },
      "en": {
        "prompt": "For a PE class, x basketballs and y volleyballs are to be bought. A basketball costs $4 each and a volleyball costs $3 each, and the conditions are 4x + 3y ≤ 30, x ≥ 3 and y ≥ 2. x and y are integers.\n(1) State what each of the three inequalities means.\n(2) Decide whether (3, 6), (5, 4) and (4, 4) are possible purchases.\n(3) Find the largest possible y and the x at that point.",
        "answer": "(1) The total cost is at most $30, there are at least 3 basketballs, and there are at least 2 volleyballs. (2) (3, 6) is possible, (5, 4) is not possible, (4, 4) is possible. (3) The largest y is 6, with x = 3.",
        "solution": "(1) 4x + 3y is the total cost, so it does not exceed $30. x ≥ 3 means buying at least 3 basketballs, and y ≥ 2 means buying at least 2 volleyballs.\n(2) (3, 6): 12 + 18 = 30 ≤ 30, and 3 ≥ 3, 6 ≥ 2, so it is on the boundary line and is possible. (5, 4): 20 + 12 = 32 > 30, so it is not possible. (4, 4): 16 + 12 = 28 ≤ 30, and 4 ≥ 3, 4 ≥ 2, so it is possible.\n(3) If x ≥ 3, then 4x ≥ 12, so 3y ≤ 30 − 4x ≤ 18, that is, y ≤ 6. For y = 6, 4x + 18 ≤ 30 gives x ≤ 3, so x = 3 only. So the largest y is 6, and x = 3 at that point.",
        "skill": "Decide which points satisfy several constraints at once, and interpret boundary inclusion and the maximum"
      },
      "zhHans": {
        "prompt": "体育课要买 x 个篮球和 y 个排球。篮球每个 4 元,排球每个 3 元,条件是 4x + 3y ≤ 30,x ≥ 3,y ≥ 2。x、y 是整数。\n(1) 说明这三个不等式各表示什么。\n(2) 分别判断 (3, 6)、(5, 4)、(4, 4) 是否是可行的购买方案。\n(3) 求 y 可能的最大值以及此时的 x。",
        "answer": "(1) 总费用不超过 30 元,篮球至少 3 个,排球至少 2 个。(2) (3, 6) 可行,(5, 4) 不可行,(4, 4) 可行。(3) y 的最大值是 6,此时 x = 3。",
        "solution": "(1) 4x + 3y 是总费用,所以不超过 30 元。x ≥ 3 表示至少买 3 个篮球,y ≥ 2 表示至少买 2 个排球。\n(2) (3, 6):12 + 18 = 30 ≤ 30,且 3 ≥ 3,6 ≥ 2,所以在边界线上,可行。(5, 4):20 + 12 = 32 > 30,所以不可行。(4, 4):16 + 12 = 28 ≤ 30,且 4 ≥ 3,4 ≥ 2,所以可行。\n(3) 若 x ≥ 3,则 4x ≥ 12,所以 3y ≤ 30 − 4x ≤ 18,即 y ≤ 6。要使 y = 6,由 4x + 18 ≤ 30 得 x ≤ 3,所以只有 x = 3。因此 y 的最大值是 6,此时 x = 3。",
        "skill": "判断哪些点同时满足多个限制条件,并解释边界是否包含及最大值"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 1,
    "locales": {
      "ko": {
        "prompt": "한 학생이 2³ × 2⁴ = 4⁷, a⁶ ÷ a² = a³이라고 계산했어요. 단, a ≠ 0이에요.\n(1) 2³ × 2⁴을 곱셈 2를 늘어놓는 방식으로 쓰고, 4⁷이 틀린 이유를 값으로 비교해 설명하세요.\n(2) a⁶ ÷ a²을 약분되는 인수가 보이게 쓰고 바르게 간단히 하세요.\n(3) 두 계산의 오류가 각각 지수 법칙의 어떤 부분을 잘못 적용한 것인지 말하세요.",
        "answer": "(1) 2³ × 2⁴ = 2⁷ = 128이고 4⁷ = 16384이므로 달라요.  (2) a⁴  (3) 곱할 때는 밑을 바꾸지 않고 지수만 더하며, 나눌 때는 지수를 나누지 않고 뺘야 해요.",
        "solution": "(1) 2³ × 2⁴ = (2·2·2) × (2·2·2·2)이므로 2가 7번 곱해진 2⁷이에요. 2⁷ = 128이고 4⁷ = 16384이므로 같지 않아요. 밑을 곱해 4로 만들면 안 되고, 같은 밑은 그대로 두고 지수 3 + 4 = 7만 더해요.\n(2) a⁶ ÷ a² = (a·a·a·a·a·a)/(a·a)에서 a 두 개가 약분되어 a·a·a·a = a⁴이에요.\n(3) 첫째 계산은 밑을 곱해 바꾼 오류, 둘째 계산은 지수를 6 ÷ 2 = 3처럼 나눈 오류예요. 같은 밑의 거듭제곱을 나눌 때는 지수를 빼서 6 − 2 = 4로 해야 해요.",
        "skill": "반복되는 곱셈으로 지수법칙을 설명하고 오류를 반례로 점검하기"
      },
      "en": {
        "prompt": "A student calculated 2³ × 2⁴ = 4⁷ and a⁶ ÷ a² = a³. Here a ≠ 0.\n(1) Write 2³ × 2⁴ by listing the 2s being multiplied, and explain why 4⁷ is wrong by comparing values.\n(2) Write a⁶ ÷ a² so that the factors that cancel are visible, and simplify it correctly.\n(3) State which part of the index laws each of the two errors applies wrongly.",
        "answer": "(1) 2³ × 2⁴ = 2⁷ = 128, but 4⁷ = 16384, so they differ. (2) a⁴ (3) When multiplying, the base is not changed and only the indices are added; when dividing, the indices are not divided but subtracted.",
        "solution": "(1) 2³ × 2⁴ = (2·2·2) × (2·2·2·2), so 2 is multiplied 7 times, giving 2⁷. 2⁷ = 128 and 4⁷ = 16384, so they are not equal. The bases must not be multiplied to make 4; the same base stays as it is and only the indices are added: 3 + 4 = 7.\n(2) a⁶ ÷ a² = (a·a·a·a·a·a)/(a·a), and two a's cancel, leaving a·a·a·a = a⁴.\n(3) The first calculation made the error of multiplying the bases and changing them; the second made the error of dividing the indices as 6 ÷ 2 = 3. When dividing powers with the same base, the indices must be subtracted: 6 − 2 = 4.",
        "skill": "Explain the index laws using repeated multiplication, and check errors with counterexamples"
      },
      "zhHans": {
        "prompt": "一名学生计算 2³ × 2⁴ = 4⁷,a⁶ ÷ a² = a³。其中 a ≠ 0。\n(1) 把 2³ × 2⁴ 写成把 2 一个个相乘的形式,并通过比较值说明 4⁷ 为什么错。\n(2) 把 a⁶ ÷ a² 写成能看出约去哪些因式的形式,并正确化简。\n(3) 说明这两个错误分别错用了指数定律的哪一部分。",
        "answer": "(1) 2³ × 2⁴ = 2⁷ = 128,而 4⁷ = 16384,两者不同。(2) a⁴ (3) 相乘时底数不变,只把指数相加;相除时不是把指数相除,而是把指数相减。",
        "solution": "(1) 2³ × 2⁴ = (2·2·2) × (2·2·2·2),所以 2 被乘了 7 次,得 2⁷。2⁷ = 128,4⁷ = 16384,所以两者不相等。不能把底数相乘变成 4;相同的底数保持不变,只把指数相加:3 + 4 = 7。\n(2) a⁶ ÷ a² = (a·a·a·a·a·a)/(a·a),约去两个 a,得 a·a·a·a = a⁴。\n(3) 第一个计算的错误是把底数相乘而改变了底数;第二个计算的错误是把指数相除,即 6 ÷ 2 = 3。相同底数的幂相除时,应把指数相减:6 − 2 = 4。",
        "skill": "用重复相乘解释指数定律,并用反例检查错误"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 2,
    "locales": {
      "ko": {
        "prompt": "A = 2x² − 3x + 4, B = x² + 5x − 6이에요.\n(1) A + B를 표준형으로 쓰고 차수를 말하세요.\n(2) A − 2B를 표준형으로 쓰고 차수를 말하세요.\n(3) A와 B는 모두 이차식인데 A − 2B의 차수가 2보다 작아진 이유를 설명하세요.",
        "answer": "(1) 3x² + 2x − 2, 이차식  (2) −13x + 16, 일차식  (3) A의 x² 계수 2와 2B의 x² 계수 2가 같아 빼면 x² 항이 사라지기 때문이에요.",
        "solution": "(1) A + B = (2x² + x²) + (−3x + 5x) + (4 − 6) = 3x² + 2x − 2이고 최고차항이 3x²이므로 이차식이에요.\n(2) 2B = 2x² + 10x − 12이므로 A − 2B = 2x² − 3x + 4 − 2x² − 10x + 12이에요. x² 항은 2x² − 2x² = 0, x 항은 −3x − 10x = −13x, 상수항은 4 + 12 = 16이므로 −13x + 16이고 일차식이에요.\n(3) 차수는 계수가 0이 아닌 항 중 가장 큰 지수예요. x² 항의 계수가 2 − 2 = 0이 되어 사라지므로 남은 최고차항은 −13x이고, 차수가 1로 낮아져요.",
        "skill": "동류항을 정리하고 계수가 0이 될 때 차수가 달라짐을 해석하기"
      },
      "en": {
        "prompt": "Let A = 2x² − 3x + 4 and B = x² + 5x − 6.\n(1) Write A + B in standard form and state its degree.\n(2) Write A − 2B in standard form and state its degree.\n(3) A and B are both quadratic expressions, so explain why the degree of A − 2B is less than 2.",
        "answer": "(1) 3x² + 2x − 2, quadratic (2) −13x + 16, linear (3) The coefficient of x² in A (2) and in 2B (2) are the same, so subtracting makes the x² term disappear.",
        "solution": "(1) A + B = (2x² + x²) + (−3x + 5x) + (4 − 6) = 3x² + 2x − 2, and the highest-degree term is 3x², so it is quadratic.\n(2) 2B = 2x² + 10x − 12, so A − 2B = 2x² − 3x + 4 − 2x² − 10x + 12. The x² term is 2x² − 2x² = 0, the x term is −3x − 10x = −13x, and the constant is 4 + 12 = 16, so it is −13x + 16, which is linear.\n(3) The degree is the largest index among the terms whose coefficients are not 0. The coefficient of the x² term becomes 2 − 2 = 0 and disappears, so the highest-degree term left is −13x, and the degree drops to 1.",
        "skill": "Collect like terms and interpret how the degree changes when a coefficient becomes 0"
      },
      "zhHans": {
        "prompt": "设 A = 2x² − 3x + 4,B = x² + 5x − 6。\n(1) 把 A + B 写成标准形式,并写出它的次数。\n(2) 把 A − 2B 写成标准形式,并写出它的次数。\n(3) A 和 B 都是二次式,说明为什么 A − 2B 的次数小于 2。",
        "answer": "(1) 3x² + 2x − 2,二次式 (2) −13x + 16,一次式 (3) A 中 x² 的系数 2 与 2B 中 x² 的系数 2 相同,相减后 x² 项消失。",
        "solution": "(1) A + B = (2x² + x²) + (−3x + 5x) + (4 − 6) = 3x² + 2x − 2,最高次项是 3x²,所以是二次式。\n(2) 2B = 2x² + 10x − 12,所以 A − 2B = 2x² − 3x + 4 − 2x² − 10x + 12。x² 项为 2x² − 2x² = 0,x 项为 −3x − 10x = −13x,常数项为 4 + 12 = 16,所以是 −13x + 16,是一次式。\n(3) 次数是系数不为 0 的项中最大的指数。x² 项的系数变为 2 − 2 = 0 而消失,所以剩下的最高次项是 −13x,次数降为 1。",
        "skill": "合并同类项,并解释系数变为 0 时次数的变化"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 3,
    "locales": {
      "ko": {
        "prompt": "가로가 (x + 5), 세로가 (x − 2)인 직사각형이 있어요. 단, x > 5예요. 가로를 3 늘리고 세로를 3 줄여 새 직사각형을 만들어요.\n(1) 처음 직사각형의 넓이를 전개해 표준형으로 쓰세요.\n(2) 새 직사각형의 넓이를 전개해 표준형으로 쓰세요.\n(3) (새 넓이) − (처음 넓이)를 구하고, 그 값이 x에 따라 변하는지 말하세요.",
        "answer": "(1) x² + 3x − 10  (2) x² + 3x − 40  (3) −30이며 x에 관계없이 일정해요.",
        "solution": "(1) (x + 5)(x − 2) = x² − 2x + 5x − 10 = x² + 3x − 10이에요.\n(2) 새 가로는 x + 8, 새 세로는 x − 5이므로 (x + 8)(x − 5) = x² − 5x + 8x − 40 = x² + 3x − 40이에요.\n(3) (x² + 3x − 40) − (x² + 3x − 10) = −30이에요. x² 항과 x 항이 모두 사라지고 상수 −30만 남으므로 x의 값과 관계없이 넓이는 항상 30만큼 줄어요.",
        "skill": "이항식을 전개해 비교하고 결과의 구조를 해석하기"
      },
      "en": {
        "prompt": "There is a rectangle with length (x + 5) and width (x − 2). Here x > 5. A new rectangle is made by increasing the length by 3 and decreasing the width by 3.\n(1) Expand the area of the original rectangle and write it in standard form.\n(2) Expand the area of the new rectangle and write it in standard form.\n(3) Find (new area) − (original area), and state whether the value changes with x.",
        "answer": "(1) x² + 3x − 10 (2) x² + 3x − 40 (3) −30, which is constant regardless of x.",
        "solution": "(1) (x + 5)(x − 2) = x² − 2x + 5x − 10 = x² + 3x − 10.\n(2) The new length is x + 8 and the new width is x − 5, so (x + 8)(x − 5) = x² − 5x + 8x − 40 = x² + 3x − 40.\n(3) (x² + 3x − 40) − (x² + 3x − 10) = −30. The x² and x terms both cancel and only the constant −30 remains, so whatever the value of x, the area always decreases by 30.",
        "skill": "Expand binomials to compare, and interpret the structure of the result"
      },
      "zhHans": {
        "prompt": "有一个长方形,长为 (x + 5),宽为 (x − 2)。其中 x > 5。把长增加 3、宽减少 3,得到一个新长方形。\n(1) 把原长方形的面积展开,写成标准形式。\n(2) 把新长方形的面积展开,写成标准形式。\n(3) 求 (新面积) − (原面积),并说明这个值是否随 x 变化。",
        "answer": "(1) x² + 3x − 10 (2) x² + 3x − 40 (3) −30,与 x 无关,是固定的。",
        "solution": "(1) (x + 5)(x − 2) = x² − 2x + 5x − 10 = x² + 3x − 10。\n(2) 新的长是 x + 8,新的宽是 x − 5,所以 (x + 8)(x − 5) = x² − 5x + 8x − 40 = x² + 3x − 40。\n(3) (x² + 3x − 40) − (x² + 3x − 10) = −30。x² 项和 x 项都消去,只剩常数 −30,所以无论 x 取什么值,面积总是减少 30。",
        "skill": "展开二项式进行比较,并解释结果的结构"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 4,
    "locales": {
      "ko": {
        "prompt": "12x³ − 18x² + 6x를 인수분해한 풀이가 2x(6x² − 9x + 3)이다. (1) 이 결과를 전개해 원래 식과 같은지 확인하세요. (2) 이 풀이가 최대 공통인수를 묶었는지 판단하고, 더 큰 공통인수가 있으면 그 공통인수로 다시 묶으세요.",
        "answer": "(1) 전개하면 원래 식과 같아요. (2) 최대 공통인수로 묶지 않았어요. 6x(2x² − 3x + 1)로 나타내야 해요.",
        "solution": "(1) 2x(6x² − 9x + 3)을 전개한다. 2x · 6x² = 12x³, 2x · (−9x) = −18x², 2x · 3 = 6x이다. 합하면 12x³ − 18x² + 6x로 원래 식과 같다. (2) 괄호 안의 6x² − 9x + 3은 세 항이 모두 3으로 나누어떨어지므로 3이라는 공통인수가 남아 있다. 따라서 2x만 묶은 것은 최대 공통인수가 아니다. 원래 식에서 계수 12, −18, 6의 최대공약수는 6이고, 문자 부분은 x³, x², x 중 지수가 가장 작은 x이다. 최대 공통인수는 6x이다. 각 항을 6x로 나누면 2x², −3x, 1이다. 따라서 12x³ − 18x² + 6x = 6x(2x² − 3x + 1)이다. 검산: 6x · 2x² = 12x³, 6x · (−3x) = −18x², 6x · 1 = 6x로 원래 식과 같다.",
        "skill": "최대 공통인수 찾기, 전개로 검산하기, 불완전한 인수분해 판별하기"
      },
      "en": {
        "prompt": "A solution factorises 12x³ − 18x² + 6x as 2x(6x² − 9x + 3). (1) Expand this result and check whether it equals the original expression. (2) Decide whether the solution has taken out the highest common factor. If a greater common factor remains, factor it out.",
        "answer": "(1) Expanding gives the original expression. (2) The highest common factor has not been taken out. It should be written as 6x(2x² − 3x + 1).",
        "solution": "(1) Expand 2x(6x² − 9x + 3). 2x · 6x² = 12x³, 2x · (−9x) = −18x², and 2x · 3 = 6x. Adding gives 12x³ − 18x² + 6x, the same as the original expression. (2) In the brackets, 6x² − 9x + 3, all three terms are divisible by 3, so a common factor of 3 remains. So taking out only 2x is not the highest common factor. In the original expression, the highest common factor of the coefficients 12, −18 and 6 is 6, and for the variable part the smallest index among x³, x² and x is x. The highest common factor is 6x. Dividing each term by 6x gives 2x², −3x and 1. So 12x³ − 18x² + 6x = 6x(2x² − 3x + 1). Check: 6x · 2x² = 12x³, 6x · (−3x) = −18x² and 6x · 1 = 6x, which equals the original expression.",
        "skill": "Find the highest common factor, check by expanding, and identify an incomplete factorisation"
      },
      "zhHans": {
        "prompt": "某解法把 12x³ − 18x² + 6x 因式分解成 2x(6x² − 9x + 3)。(1) 把这个结果展开,检验是否与原式相同。(2) 判断这个解法是否已提出最大公因式。如果还剩下更大的公因式,请将它提出。",
        "answer": "(1) 展开后与原式相同。(2) 尚未提出最大公因式。应写成 6x(2x² − 3x + 1)。",
        "solution": "(1) 展开 2x(6x² − 9x + 3)。2x · 6x² = 12x³,2x · (−9x) = −18x²,2x · 3 = 6x。相加得 12x³ − 18x² + 6x,与原式相同。(2) 括号内的 6x² − 9x + 3 三项都能被 3 整除,所以还剩下公因式 3。因此只提出 2x 不是最大公因式。在原式中,系数 12、−18、6 的最大公约数是 6,字母部分取 x³、x²、x 中指数最小的 x。最大公因式是 6x。把各项除以 6x,得 2x²、−3x、1。所以 12x³ − 18x² + 6x = 6x(2x² − 3x + 1)。检验:6x · 2x² = 12x³,6x · (−3x) = −18x²,6x · 1 = 6x,与原式相同。",
        "skill": "找出最大公因式,通过展开检验,并识别不完整的因式分解"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 5,
    "locales": {
      "ko": {
        "prompt": "입력 n이 0, 1, 2, 3일 때 표 A의 출력은 5, 8, 11, 14이고 표 B의 출력은 1, 2, 4, 8이다. (1) 각 표가 선형 관계인지 지수 관계인지 판별하고 식으로 나타내세요. (2) n이 0 이상의 정수일 때 B의 출력이 A의 출력보다 처음으로 커지는 n의 값을 구하세요.",
        "answer": "(1) A는 선형 관계로 A(n) = 5 + 3n이고, B는 지수 관계로 B(n) = 2ⁿ이다. (2) n = 5",
        "solution": "(1) 표 A의 차이는 8 − 5 = 3, 11 − 8 = 3, 14 − 11 = 3으로 일정하다. 따라서 선형 관계이고 n = 0일 때 5이므로 A(n) = 5 + 3n이다. 표 B의 차이는 1, 2, 4로 일정하지 않다. 비율은 2 ÷ 1 = 2, 4 ÷ 2 = 2, 8 ÷ 4 = 2로 일정하므로 지수 관계이다. n = 0일 때 1이므로 B(n) = 2ⁿ이다. (2) 값을 비교한다. n = 0: A = 5, B = 1. n = 1: 8, 2. n = 2: 11, 4. n = 3: 14, 8. n = 4: A = 5 + 12 = 17, B = 16으로 아직 B가 작다. n = 5: A = 5 + 15 = 20, B = 32로 B가 더 크다. 4까지는 B가 크지 않았으므로 처음으로 커지는 값은 n = 5이다.",
        "skill": "일정한 차이와 일정한 비율 구별하기, 식 세우기, 두 증가 방식 비교하기"
      },
      "en": {
        "prompt": "When the input n is 0, 1, 2 and 3, the outputs of table A are 5, 8, 11 and 14, and the outputs of table B are 1, 2, 4 and 8. (1) Decide whether each table is a linear or an exponential relationship, and write each as a formula. (2) For integers n that are at least 0, find the first value of n at which the output of B becomes greater than the output of A.",
        "answer": "(1) A is linear with A(n) = 5 + 3n, and B is exponential with B(n) = 2ⁿ. (2) n = 5",
        "solution": "(1) The differences in table A are 8 − 5 = 3, 11 − 8 = 3 and 14 − 11 = 3, which are constant. So it is linear, and since it is 5 when n = 0, A(n) = 5 + 3n. The differences in table B are 1, 2 and 4, which are not constant. The ratios are 2 ÷ 1 = 2, 4 ÷ 2 = 2 and 8 ÷ 4 = 2, which are constant, so it is exponential. Since it is 1 when n = 0, B(n) = 2ⁿ. (2) Compare the values. n = 0: A = 5, B = 1. n = 1: 8, 2. n = 2: 11, 4. n = 3: 14, 8. n = 4: A = 5 + 12 = 17, B = 16, so B is still smaller. n = 5: A = 5 + 15 = 20, B = 32, so B is larger. B was not larger up to 4, so the first value is n = 5.",
        "skill": "Distinguish constant differences from constant ratios, write formulas, and compare two kinds of growth"
      },
      "zhHans": {
        "prompt": "当输入 n 为 0、1、2、3 时,表 A 的输出是 5、8、11、14,表 B 的输出是 1、2、4、8。(1) 判别每个表是一次(线性)关系还是指数关系,并分别写成式子。(2) 当 n 是不小于 0 的整数时,求 B 的输出第一次大于 A 的输出时 n 的值。",
        "answer": "(1) A 是线性关系,A(n) = 5 + 3n;B 是指数关系,B(n) = 2ⁿ。(2) n = 5",
        "solution": "(1) 表 A 的差是 8 − 5 = 3,11 − 8 = 3,14 − 11 = 3,固定不变。所以是线性关系,n = 0 时为 5,所以 A(n) = 5 + 3n。表 B 的差是 1、2、4,不固定。比是 2 ÷ 1 = 2,4 ÷ 2 = 2,8 ÷ 4 = 2,固定不变,所以是指数关系。n = 0 时为 1,所以 B(n) = 2ⁿ。(2) 比较各个值。n = 0:A = 5,B = 1。n = 1:8,2。n = 2:11,4。n = 3:14,8。n = 4:A = 5 + 12 = 17,B = 16,B 仍然较小。n = 5:A = 5 + 15 = 20,B = 32,B 较大。到 4 为止 B 都不比 A 大,所以第一次大于的值是 n = 5。",
        "skill": "区分固定的差与固定的比,写出式子,并比较两种增长方式"
      }
    }
  },
  {
    "unitId": "exponents-polynomials",
    "lesson": 6,
    "locales": {
      "ko": {
        "prompt": "두 수량이 단계 t에 따라 f(t) = 400(0.9)ᵗ, g(t) = 100(1.2)ᵗ으로 변한다. (1) 각 식의 시작값과 매 단계의 변화율을 해석하세요. (2) g(t)가 f(t)보다 처음으로 커지는 정수 t를 구하고, 시작값이 더 큰 f가 계속 더 큰 상태를 유지하지 못하는 이유를 설명하세요.",
        "answer": "(1) f는 시작값 400이고 매 단계 10%씩 감소한다. g는 시작값 100이고 매 단계 20%씩 증가한다. (2) t = 5. g는 증가하고 f는 감소하기 때문이다.",
        "solution": "(1) t = 0일 때 f(0) = 400, g(0) = 100이다. f의 인자 0.9는 1보다 작으므로 매 단계 원래의 90%가 되어 10%씩 감소한다. g의 인자 1.2는 1보다 크므로 매 단계 20%씩 증가한다. (2) 값을 비교한다. t = 4: f(4) = 400 × 0.6561 = 262.44, g(4) = 100 × 2.0736 = 207.36이므로 아직 f가 크다. t = 5: f(5) = 400 × 0.59049 = 236.196, g(5) = 100 × 2.48832 = 248.832이므로 g가 처음으로 커진다. 따라서 t = 5이다. f는 매 단계 줄어들고 g는 매 단계 늘어나므로 두 값의 차이가 좁혀지다가 역전된다. 시작값이 크더라도 변화 인자가 작으면 결국 뒤질 수 있다.",
        "skill": "시작값과 성장·감소 인자 해석하기, 두 지수 모델 비교하기, 값 대입으로 검산하기"
      },
      "en": {
        "prompt": "Two quantities change with step t as f(t) = 400(0.9)ᵗ and g(t) = 100(1.2)ᵗ. (1) Interpret the starting value and the rate of change per step of each formula. (2) Find the first integer t at which g(t) becomes greater than f(t), and explain why f, which has the larger starting value, cannot stay larger all the time.",
        "answer": "(1) f has starting value 400 and decreases by 10% each step. g has starting value 100 and increases by 20% each step. (2) t = 5. This is because g increases while f decreases.",
        "solution": "(1) When t = 0, f(0) = 400 and g(0) = 100. The factor 0.9 of f is less than 1, so each step it becomes 90% of the previous value, which is a 10% decrease. The factor 1.2 of g is greater than 1, so it increases by 20% each step. (2) Compare the values. t = 4: f(4) = 400 × 0.6561 = 262.44 and g(4) = 100 × 2.0736 = 207.36, so f is still larger. t = 5: f(5) = 400 × 0.59049 = 236.196 and g(5) = 100 × 2.48832 = 248.832, so g becomes larger for the first time. So t = 5. f decreases and g increases at every step, so the gap between the two values narrows and then reverses. Even with a larger starting value, a smaller change factor can eventually fall behind.",
        "skill": "Interpret starting values and growth and decay factors, compare two exponential models, and check by substituting values"
      },
      "zhHans": {
        "prompt": "两个量随步数 t 的变化为 f(t) = 400(0.9)ᵗ,g(t) = 100(1.2)ᵗ。(1) 解释每个式子的初始值和每一步的变化率。(2) 求 g(t) 第一次大于 f(t) 时的整数 t,并说明为什么初始值较大的 f 不能一直保持较大。",
        "answer": "(1) f 的初始值为 400,每一步减少 10%。g 的初始值为 100,每一步增加 20%。(2) t = 5。这是因为 g 在增加,而 f 在减少。",
        "solution": "(1) t = 0 时,f(0) = 400,g(0) = 100。f 的因数 0.9 小于 1,所以每一步变成原来的 90%,即每一步减少 10%。g 的因数 1.2 大于 1,所以每一步增加 20%。(2) 比较各个值。t = 4:f(4) = 400 × 0.6561 = 262.44,g(4) = 100 × 2.0736 = 207.36,所以 f 仍然较大。t = 5:f(5) = 400 × 0.59049 = 236.196,g(5) = 100 × 2.48832 = 248.832,所以 g 第一次变大。因此 t = 5。f 每一步都在减少,g 每一步都在增加,所以两个值的差距先缩小,然后发生逆转。即使初始值较大,变化因数较小,最终也可能落后。",
        "skill": "解释初始值与增长、衰减因数,比较两个指数模型,并通过代入值进行检验"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 1,
    "locales": {
      "ko": {
        "prompt": "한 변의 길이가 x(x > 2)인 정사각형 모양의 땅이 있다. 가로를 3만큼 늘리고 세로를 2만큼 줄여 직사각형 모양으로 바꾸었다. (1) 새 땅의 넓이를 표준형 ax² + bx + c로 나타내세요. (2) 새 넓이에서 원래 넓이를 뺀 식을 구하고, x가 어떤 범위일 때 새 땅이 더 넓은지 말하세요.",
        "answer": "(1) x² + x − 6 (2) 차이는 x − 6이고, x > 6일 때 새 땅이 더 넓다.",
        "solution": "(1) 새 가로는 x + 3, 새 세로는 x − 2이므로 넓이는 (x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6이다. x²항은 x에 관한 정사각형 부분을, x항은 가로 늘림 3x와 세로 줄임 −2x가 합쳐진 변화량 x를, 상수항 −6은 3 × (−2)로 모서리에서 생기는 부분을 나타낸다. (2) 원래 넓이는 x²이므로 차이는 (x² + x − 6) − x² = x − 6이다. 새 땅이 더 넓으려면 x − 6 > 0이어야 하므로 x > 6이다. 검산: x = 6이면 새 넓이는 9 × 4 = 36이고 원래 넓이는 36으로 같다. x = 8이면 새 넓이는 11 × 6 = 66이고 원래 넓이는 64로 더 넓다.",
        "skill": "식 세우기, 전개해 표준형 만들기, 각 항의 의미 해석하기, 두 넓이 비교하기"
      },
      "en": {
        "prompt": "There is a square plot of land with side length x (x > 2). The length is increased by 3 and the width is decreased by 2 to change it into a rectangular plot. (1) Write the area of the new plot in standard form ax² + bx + c. (2) Find the expression for the new area minus the original area, and state for what range of x the new plot is larger.",
        "answer": "(1) x² + x − 6 (2) The difference is x − 6, and the new plot is larger when x > 6.",
        "solution": "(1) The new length is x + 3 and the new width is x − 2, so the area is (x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6. The x² term is the square part in x, the x term is the change x made up of the increase 3x in length and the decrease −2x in width, and the constant term −6 is 3 × (−2), the part arising at the corner. (2) The original area is x², so the difference is (x² + x − 6) − x² = x − 6. For the new plot to be larger, x − 6 > 0, so x > 6. Check: when x = 6, the new area is 9 × 4 = 36 and the original area is 36, which are equal. When x = 8, the new area is 11 × 6 = 66 and the original is 64, so it is larger.",
        "skill": "Write an expression, expand to standard form, interpret the meaning of each term, and compare two areas"
      },
      "zhHans": {
        "prompt": "有一块边长为 x (x > 2) 的正方形土地。把长增加 3、宽减少 2,改成长方形土地。(1) 把新土地的面积写成标准形式 ax² + bx + c。(2) 求新面积减去原面积的式子,并说明 x 在什么范围时新土地更大。",
        "answer": "(1) x² + x − 6 (2) 差为 x − 6,当 x > 6 时新土地更大。",
        "solution": "(1) 新的长是 x + 3,新的宽是 x − 2,所以面积为 (x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6。x² 项表示以 x 为边的正方形部分,x 项是长增加 3x 与宽减少 −2x 合起来的变化量 x,常数项 −6 是 3 × (−2),表示角上产生的部分。(2) 原面积是 x²,所以差为 (x² + x − 6) − x² = x − 6。新土地要更大,需要 x − 6 > 0,所以 x > 6。检验:x = 6 时,新面积为 9 × 4 = 36,原面积为 36,相等。x = 8 时,新面积为 11 × 6 = 66,原面积为 64,新土地更大。",
        "skill": "列式,展开成标准形式,解释各项的意义,并比较两个面积"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 2,
    "locales": {
      "ko": {
        "prompt": "k가 양의 정수일 때 x² + kx + 12가 정수 계수의 두 일차식의 곱 (x + r)(x + s)로 인수분해되도록 하는 k의 값을 모두 구하세요. 구한 k 중 가장 작은 값에 대해 인수분해한 결과를 전개로 확인하세요.",
        "answer": "k = 7, 8, 13. 가장 작은 k = 7일 때 x² + 7x + 12 = (x + 3)(x + 4)",
        "solution": "x² + kx + 12 = (x + r)(x + s)로 쓰려면 r × s = 12이고 r + s = k이어야 한다. k가 양수이고 곱이 양수이므로 r, s는 모두 양의 정수이다. 곱이 12인 양의 정수 쌍은 (1, 12), (2, 6), (3, 4)이다. 합은 각각 13, 8, 7이므로 k = 13, 8, 7이다. 음의 정수 쌍 (−1, −12) 등은 합이 음수가 되어 k > 0에 맞지 않는다. 가장 작은 k = 7일 때 (x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12로 원래 식과 같다.",
        "skill": "곱과 합의 조건으로 식 세우기, 가능한 경우 모두 따지기, 전개로 검산하기"
      },
      "en": {
        "prompt": "When k is a positive integer, find all values of k for which x² + kx + 12 can be factorised as the product of two linear expressions with integer coefficients, (x + r)(x + s). For the smallest such k, check the factorisation by expanding.",
        "answer": "k = 7, 8, 13. For the smallest k = 7, x² + 7x + 12 = (x + 3)(x + 4)",
        "solution": "To write x² + kx + 12 = (x + r)(x + s), we need r × s = 12 and r + s = k. Since k is positive and the product is positive, r and s are both positive integers. The pairs of positive integers with product 12 are (1, 12), (2, 6) and (3, 4). Their sums are 13, 8 and 7, so k = 13, 8 and 7. Pairs of negative integers such as (−1, −12) have a negative sum, which does not fit k > 0. For the smallest k = 7, (x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12, which equals the original expression.",
        "skill": "Set up an equation from product and sum conditions, consider all possible cases, and check by expanding"
      },
      "zhHans": {
        "prompt": "当 k 是正整数时,求使 x² + kx + 12 能因式分解成两个整数系数的一次式之积 (x + r)(x + s) 的所有 k 的值。对所求的 k 中最小的一个,用展开来检验因式分解的结果。",
        "answer": "k = 7, 8, 13。最小的 k = 7 时,x² + 7x + 12 = (x + 3)(x + 4)",
        "solution": "要写成 x² + kx + 12 = (x + r)(x + s),需要 r × s = 12 且 r + s = k。因为 k 是正数且积为正数,所以 r、s 都是正整数。积为 12 的正整数对有 (1, 12)、(2, 6)、(3, 4)。它们的和分别是 13、8、7,所以 k = 13、8、7。负整数对如 (−1, −12) 等,和为负数,不符合 k > 0。对最小的 k = 7,(x + 3)(x + 4) = x² + 4x + 3x + 12 = x² + 7x + 12,与原式相同。",
        "skill": "用积与和的条件列方程,考虑所有可能的情形,并通过展开检验"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 3,
    "locales": {
      "ko": {
        "prompt": "x² + 2x = 15를 푸는 어떤 풀이는 x(x + 2) = 15이므로 x = 15 또는 x + 2 = 15라고 했다. 이 풀이가 틀린 이유를 곱이 0인 성질로 설명하고, 반례로 x = 15가 해가 아님을 보이세요. 그리고 바르게 풀어 두 해를 검산하세요.",
        "answer": "곱이 15이므로 한 인수가 15라고 할 수 없다. x = 15는 해가 아니다. 바른 해는 x = −5 또는 x = 3이다.",
        "solution": "곱이 0이면 적어도 한 인수가 0이라는 성질은 한쪽이 0일 때만 쓸 수 있다. 곱이 15인 경우 x(x + 2) = 15에서 x = 15라고 하면 x + 2 = 17이 되어 곱은 255이므로 15와 다르다. 따라서 x = 15는 해가 아니다. 바르게 풀기 위해 한쪽을 0으로 만든다. x² + 2x − 15 = 0이다. 곱이 −15이고 합이 2인 두 수는 5와 −3이므로 (x + 5)(x − 3) = 0이다. 따라서 x + 5 = 0 또는 x − 3 = 0이고 x = −5 또는 x = 3이다. 검산: x = −5이면 (−5)² + 2(−5) = 25 − 10 = 15이다. x = 3이면 3² + 2 × 3 = 9 + 6 = 15이다. 두 값 모두 원래 방정식을 만족한다.",
        "skill": "오류 진단, 한쪽이 0인 꼴로 정리하기, 곱이 0인 성질로 풀기, 대입 검산"
      },
      "en": {
        "prompt": "A solution of x² + 2x = 15 says x(x + 2) = 15, so x = 15 or x + 2 = 15. Explain why this solution is wrong using the zero-product property, and show by a counterexample that x = 15 is not a solution. Then solve correctly and check both solutions.",
        "answer": "Since the product is 15, we cannot say that one factor is 15. x = 15 is not a solution. The correct solutions are x = −5 or x = 3.",
        "solution": "The property that if a product is 0 then at least one factor is 0 can only be used when the product is 0. For a product of 15, taking x = 15 in x(x + 2) = 15 gives x + 2 = 17, so the product is 255, which differs from 15. So x = 15 is not a solution. To solve correctly, make one side 0: x² + 2x − 15 = 0. The two numbers with product −15 and sum 2 are 5 and −3, so (x + 5)(x − 3) = 0. So x + 5 = 0 or x − 3 = 0, and x = −5 or x = 3. Check: when x = −5, (−5)² + 2(−5) = 25 − 10 = 15. When x = 3, 3² + 2 × 3 = 9 + 6 = 15. Both values satisfy the original equation.",
        "skill": "Diagnose an error, rearrange to a form equal to 0, solve using the zero-product property, and check by substitution"
      },
      "zhHans": {
        "prompt": "有人解 x² + 2x = 15 时说 x(x + 2) = 15,所以 x = 15 或 x + 2 = 15。请用积为 0 的性质说明这个解法为什么错,并用反例说明 x = 15 不是解。然后正确求解并检验两个解。",
        "answer": "积是 15,不能说有一个因式是 15。x = 15 不是解。正确的解是 x = −5 或 x = 3。",
        "solution": "“积为 0,则至少有一个因式为 0”这个性质只有在积为 0 时才能使用。积为 15 时,在 x(x + 2) = 15 中取 x = 15,则 x + 2 = 17,积为 255,与 15 不同。所以 x = 15 不是解。要正确求解,先把一边化为 0:x² + 2x − 15 = 0。积为 −15、和为 2 的两个数是 5 和 −3,所以 (x + 5)(x − 3) = 0。因此 x + 5 = 0 或 x − 3 = 0,x = −5 或 x = 3。检验:x = −5 时,(−5)² + 2(−5) = 25 − 10 = 15。x = 3 时,3² + 2 × 3 = 9 + 6 = 15。两个值都满足原方程。",
        "skill": "诊断错误,把方程化成一边为 0 的形式,用积为 0 的性质求解,并代入检验"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 4,
    "locales": {
      "ko": {
        "prompt": "방정식 x² − 6x + k = 0에서 k = 2, k = 9, k = 10일 때 각각 실근이 몇 개인지 b² − 4ac의 값으로 판별하세요. 그리고 k = 2일 때의 해를 근의 공식으로 정확히 구하고, k = 9일 때의 결과를 인수분해로 확인하세요.",
        "answer": "k = 2: 서로 다른 실근 2개, x = 3 + √7 또는 x = 3 − √7. k = 9: 실근 1개(중근), x = 3. k = 10: 실근 없음.",
        "solution": "a = 1, b = −6, c = k이므로 b² − 4ac = 36 − 4k이다. k = 2일 때 36 − 8 = 28 > 0이므로 서로 다른 실근이 2개이다. k = 9일 때 36 − 36 = 0이므로 실근이 1개이다. k = 10일 때 36 − 40 = −4 \u003c 0이므로 실근이 없다. k = 2의 해는 x = (6 ± √28) ÷ 2이다. √28 = 2√7이므로 x = (6 ± 2√7) ÷ 2 = 3 ± √7이다. k = 9일 때 x = (6 ± 0) ÷ 2 = 3이다. 확인: x² − 6x + 9 = (x − 3)² = 0이므로 해는 x = 3 하나뿐이고 근의 공식의 결과와 같다.",
        "skill": "판별식으로 실근 개수 판단하기, 근의 공식으로 정확한 해 구하기, 인수분해로 확인하기"
      },
      "en": {
        "prompt": "For the equation x² − 6x + k = 0, use the value of b² − 4ac to decide how many real roots there are when k = 2, k = 9 and k = 10. Then find the solutions exactly using the quadratic formula when k = 2, and confirm the result for k = 9 by factorising.",
        "answer": "k = 2: 2 distinct real roots, x = 3 + √7 or x = 3 − √7. k = 9: 1 real root (repeated root), x = 3. k = 10: no real roots.",
        "solution": "Here a = 1, b = −6 and c = k, so b² − 4ac = 36 − 4k. When k = 2, 36 − 8 = 28 > 0, so there are 2 distinct real roots. When k = 9, 36 − 36 = 0, so there is 1 real root. When k = 10, 36 − 40 = −4 \u003c 0, so there are no real roots. The solutions for k = 2 are x = (6 ± √28) ÷ 2. Since √28 = 2√7, x = (6 ± 2√7) ÷ 2 = 3 ± √7. When k = 9, x = (6 ± 0) ÷ 2 = 3. Confirmation: x² − 6x + 9 = (x − 3)² = 0, so the only solution is x = 3, the same as the result from the quadratic formula.",
        "skill": "Use the discriminant to decide the number of real roots, find exact solutions with the quadratic formula, and confirm by factorising"
      },
      "zhHans": {
        "prompt": "对于方程 x² − 6x + k = 0,分别用 b² − 4ac 的值判断 k = 2、k = 9、k = 10 时有几个实根。然后用求根公式准确求出 k = 2 时的解,并用因式分解确认 k = 9 时的结果。",
        "answer": "k = 2:2 个不同的实根,x = 3 + √7 或 x = 3 − √7。k = 9:1 个实根(重根),x = 3。k = 10:没有实根。",
        "solution": "这里 a = 1,b = −6,c = k,所以 b² − 4ac = 36 − 4k。k = 2 时,36 − 8 = 28 > 0,所以有 2 个不同的实根。k = 9 时,36 − 36 = 0,所以有 1 个实根。k = 10 时,36 − 40 = −4 \u003c 0,所以没有实根。k = 2 的解为 x = (6 ± √28) ÷ 2。因为 √28 = 2√7,所以 x = (6 ± 2√7) ÷ 2 = 3 ± √7。k = 9 时,x = (6 ± 0) ÷ 2 = 3。确认:x² − 6x + 9 = (x − 3)² = 0,所以解只有 x = 3 一个,与求根公式的结果相同。",
        "skill": "用判别式判断实根个数,用求根公式求准确解,并用因式分解确认"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 5,
    "locales": {
      "ko": {
        "prompt": "이차함수의 그래프가 x축과 (−1, 0), (5, 0)에서 만나고 y축과 (0, −10)에서 만난다. (1) 함수식을 구하세요. (2) 대칭축과 꼭짓점을 구하세요. (3) 구한 식을 표준형으로 나타내고 꼭짓점의 좌표를 대입해 검산하세요.",
        "answer": "(1) y = 2(x + 1)(x − 5) (2) 대칭축 x = 2, 꼭짓점 (2, −18) (3) y = 2x² − 8x − 10",
        "solution": "(1) x절편이 −1과 5이므로 y = a(x + 1)(x − 5)로 둘 수 있다. x = 0일 때 y = a × 1 × (−5) = −5a = −10이므로 a = 2이다. 따라서 y = 2(x + 1)(x − 5)이다. (2) 대칭축은 두 x절편의 한가운데이므로 x = (−1 + 5) ÷ 2 = 2이다. x = 2를 대입하면 y = 2 × 3 × (−3) = −18이므로 꼭짓점은 (2, −18)이다. (3) 전개하면 2(x² − 4x − 5) = 2x² − 8x − 10이다. 검산: x = 2에서 2 × 4 − 16 − 10 = −18로 일치한다. x = 0에서 −10, x = −1에서 2 + 8 − 10 = 0, x = 5에서 50 − 40 − 10 = 0으로 주어진 점과 모두 맞는다.",
        "skill": "그래프 정보로 식 세우기, 대칭축과 꼭짓점 찾기, 표준형 전개와 대입 검산"
      },
      "en": {
        "prompt": "The graph of a quadratic function meets the x-axis at (−1, 0) and (5, 0) and meets the y-axis at (0, −10). (1) Find the function rule. (2) Find the axis of symmetry and the vertex. (3) Write the rule in standard form and check it by substituting the coordinates of the vertex.",
        "answer": "(1) y = 2(x + 1)(x − 5) (2) Axis of symmetry x = 2, vertex (2, −18) (3) y = 2x² − 8x − 10",
        "solution": "(1) The x-intercepts are −1 and 5, so we can write y = a(x + 1)(x − 5). When x = 0, y = a × 1 × (−5) = −5a = −10, so a = 2. So y = 2(x + 1)(x − 5). (2) The axis of symmetry is midway between the two x-intercepts, so x = (−1 + 5) ÷ 2 = 2. Substituting x = 2 gives y = 2 × 3 × (−3) = −18, so the vertex is (2, −18). (3) Expanding gives 2(x² − 4x − 5) = 2x² − 8x − 10. Check: at x = 2, 2 × 4 − 16 − 10 = −18, which matches. At x = 0 it gives −10, at x = −1 it gives 2 + 8 − 10 = 0, and at x = 5 it gives 50 − 40 − 10 = 0, all matching the given points.",
        "skill": "Write a rule from graph information, find the axis of symmetry and vertex, and expand to standard form and check by substitution"
      },
      "zhHans": {
        "prompt": "某二次函数的图像与 x 轴相交于 (−1, 0) 和 (5, 0),与 y 轴相交于 (0, −10)。(1) 求函数式。(2) 求对称轴和顶点。(3) 把所求的式子写成标准形式,并代入顶点的坐标检验。",
        "answer": "(1) y = 2(x + 1)(x − 5) (2) 对称轴 x = 2,顶点 (2, −18) (3) y = 2x² − 8x − 10",
        "solution": "(1) x 截距是 −1 和 5,所以可设 y = a(x + 1)(x − 5)。x = 0 时,y = a × 1 × (−5) = −5a = −10,所以 a = 2。因此 y = 2(x + 1)(x − 5)。(2) 对称轴在两个 x 截距的正中间,所以 x = (−1 + 5) ÷ 2 = 2。代入 x = 2,得 y = 2 × 3 × (−3) = −18,所以顶点是 (2, −18)。(3) 展开得 2(x² − 4x − 5) = 2x² − 8x − 10。检验:x = 2 时,2 × 4 − 16 − 10 = −18,相符。x = 0 时为 −10,x = −1 时为 2 + 8 − 10 = 0,x = 5 时为 50 − 40 − 10 = 0,都与已知的点相符。",
        "skill": "根据图像信息写出函数式,求对称轴和顶点,并展开成标准形式及代入检验"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 6,
    "locales": {
      "ko": {
        "prompt": "공을 던진 지 t초 뒤의 높이가 h(t) = −4(t − 2)² + 25(미터)이다. (1) 가장 높은 높이와 그때의 시간을 구하세요. (2) 던진 순간의 높이와 공이 땅에 닿는 시각을 구하세요. (3) 이 상황에서 t의 범위를 정하고, 식으로만 보면 t = −1에서도 값이 있는데 왜 쓰지 않는지 설명하세요.",
        "answer": "(1) 최댓값 25m, t = 2초 (2) 던진 순간 9m, 땅에 닿는 시각 t = 4.5초 (3) 0 ≤ t ≤ 4.5. t = −1은 던지기 전이라 상황에 맞지 않는다.",
        "solution": "(1) 계수 −4가 음수이므로 포물선은 아래로 열리고 꼭짓점의 값이 최댓값이다. 꼭짓점은 (2, 25)이므로 2초 뒤 25m가 가장 높다. (2) h(0) = −4(−2)² + 25 = −16 + 25 = 9이므로 던진 순간의 높이는 9m이다. 땅에 닿을 때는 h(t) = 0이므로 −4(t − 2)² + 25 = 0, (t − 2)² = 25/4, t − 2 = ±5/2이다. t = 4.5 또는 t = −0.5이다. 시간은 던진 뒤이므로 t ≥ 0이어야 하고 t = 4.5이다. (3) 던진 순간부터 땅에 닿을 때까지가 상황이므로 0 ≤ t ≤ 4.5이다. t = −1은 던지기 전이므로 의미가 없다. 검산: h(4.5) = −4 × 6.25 + 25 = 0이다.",
        "skill": "꼭짓점형으로 최댓값 해석하기, 방정식으로 땅에 닿는 시각 찾기, 상황에 맞는 정의역 정하기"
      },
      "en": {
        "prompt": "The height of a ball t seconds after it is thrown is h(t) = −4(t − 2)² + 25 (metres). (1) Find the greatest height and the time at which it occurs. (2) Find the height at the moment of throwing and the time when the ball hits the ground. (3) State the range of t in this situation, and explain why t = −1 is not used even though the formula gives a value there.",
        "answer": "(1) Maximum 25 m, at t = 2 seconds (2) 9 m at the moment of throwing, and the ball hits the ground at t = 4.5 seconds (3) 0 ≤ t ≤ 4.5. t = −1 is before the throw, so it does not fit the situation.",
        "solution": "(1) The coefficient −4 is negative, so the parabola opens downward and the value at the vertex is the maximum. The vertex is (2, 25), so the greatest height is 25 m after 2 seconds. (2) h(0) = −4(−2)² + 25 = −16 + 25 = 9, so the height at the moment of throwing is 9 m. When the ball hits the ground, h(t) = 0, so −4(t − 2)² + 25 = 0, (t − 2)² = 25/4 and t − 2 = ±5/2. So t = 4.5 or t = −0.5. Time is after the throw, so t ≥ 0 and t = 4.5. (3) The situation runs from the moment of throwing to the moment of hitting the ground, so 0 ≤ t ≤ 4.5. t = −1 is before the throw, so it has no meaning. Check: h(4.5) = −4 × 6.25 + 25 = 0.",
        "skill": "Interpret the maximum from vertex form, find when the ball lands using an equation, and choose a domain that fits the situation"
      },
      "zhHans": {
        "prompt": "球被抛出 t 秒后的高度为 h(t) = −4(t − 2)² + 25(米)。(1) 求最大高度及此时的时间。(2) 求抛出瞬间的高度以及球落地的时刻。(3) 写出这个情境中 t 的范围,并说明为什么式子在 t = −1 时有值,但不使用它。",
        "answer": "(1) 最大值 25 m,在 t = 2 秒时 (2) 抛出瞬间为 9 m,落地时刻 t = 4.5 秒 (3) 0 ≤ t ≤ 4.5。t = −1 是抛出之前,不符合情境。",
        "solution": "(1) 系数 −4 为负数,所以抛物线开口向下,顶点的值就是最大值。顶点是 (2, 25),所以 2 秒后最大高度为 25 m。(2) h(0) = −4(−2)² + 25 = −16 + 25 = 9,所以抛出瞬间的高度是 9 m。落地时 h(t) = 0,所以 −4(t − 2)² + 25 = 0,(t − 2)² = 25/4,t − 2 = ±5/2。所以 t = 4.5 或 t = −0.5。时间是抛出之后,所以 t ≥ 0,t = 4.5。(3) 情境是从抛出瞬间到落地为止,所以 0 ≤ t ≤ 4.5。t = −1 是抛出之前,没有意义。检验:h(4.5) = −4 × 6.25 + 25 = 0。",
        "skill": "用顶点式解释最大值,用方程求落地时刻,并确定符合情境的定义域"
      }
    }
  },
  {
    "unitId": "quadratic-models",
    "lesson": 7,
    "locales": {
      "ko": {
        "prompt": "단계 n이 0, 1, 2, 3일 때 측정값이 3, 5, 9, 15이다. (1) 1차 차이와 2차 차이, 연이은 값의 비율을 비교해 선형·지수·이차 중 알맞은 모델을 고르세요. (2) 그 모델의 식을 세우고 n = 4과 n = 10일 때 값을 예측하세요. (3) n이 단계 수라는 점에서 이 식을 쓸 수 있는 범위와 예측의 한계를 설명하세요.",
        "answer": "(1) 이차 모델 (2) f(n) = n² + n + 3, f(4) = 23, f(10) = 113 (3) n은 0 이상의 정수 단계에서만 의미가 있고, 자료 범위(0~3) 밖의 n = 10 값은 같은 규칙이 계속된다는 가정에 의존한다.",
        "solution": "(1) 1차 차이는 5 − 3 = 2, 9 − 5 = 4, 15 − 9 = 6으로 일정하지 않으므로 선형이 아니다. 비율은 5/3, 9/5, 15/9로 일정하지 않으므로 지수도 아니다. 2차 차이는 4 − 2 = 2, 6 − 4 = 2로 일정하므로 이차 모델이다. (2) f(n) = an² + bn + c에서 2차 차이는 2a이므로 2a = 2, a = 1이다. f(0) = 3이므로 c = 3이다. f(1) = 1 + b + 3 = 5이므로 b = 1이다. 따라서 f(n) = n² + n + 3이다. 검산: f(2) = 4 + 2 + 3 = 9, f(3) = 9 + 3 + 3 = 15로 표와 같다. f(4) = 16 + 4 + 3 = 23이고, 1차 차이가 8이 되어 15 + 8 = 23과도 일치한다. f(10) = 100 + 10 + 3 = 113이다. (3) n은 단계 수이므로 0 이상의 정수일 때만 의미가 있다. 식으로는 n = −1일 때 3이 나오지만 단계로 해석할 수 없다. 또 자료가 n = 0~3뿐이므로 n = 10의 값은 같은 이차 규칙이 계속된다고 가정한 예측일 뿐이다.",
        "skill": "1차·2차 차이와 비율 비교하기, 이차 모델 식 세우기, 예측과 정의역의 한계 설명하기"
      },
      "en": {
        "prompt": "At steps n = 0, 1, 2 and 3, the measured values are 3, 5, 9 and 15. (1) Compare the first differences, the second differences and the ratios of consecutive values, and choose the suitable model among linear, exponential and quadratic. (2) Write the formula of that model and predict the values at n = 4 and n = 10. (3) Since n is the number of steps, explain the range in which this formula can be used and the limits of the prediction.",
        "answer": "(1) A quadratic model (2) f(n) = n² + n + 3, f(4) = 23, f(10) = 113 (3) n has meaning only for integer steps that are at least 0, and the value at n = 10, outside the data range (0 to 3), depends on the assumption that the same rule continues.",
        "solution": "(1) The first differences are 5 − 3 = 2, 9 − 5 = 4 and 15 − 9 = 6, which are not constant, so it is not linear. The ratios 5/3, 9/5 and 15/9 are not constant, so it is not exponential either. The second differences are 4 − 2 = 2 and 6 − 4 = 2, which are constant, so it is a quadratic model. (2) In f(n) = an² + bn + c, the second difference is 2a, so 2a = 2 and a = 1. Since f(0) = 3, c = 3. Since f(1) = 1 + b + 3 = 5, b = 1. So f(n) = n² + n + 3. Check: f(2) = 4 + 2 + 3 = 9 and f(3) = 9 + 3 + 3 = 15, the same as the table. f(4) = 16 + 4 + 3 = 23, and the first difference is 8, which also agrees with 15 + 8 = 23. f(10) = 100 + 10 + 3 = 113. (3) Since n is a number of steps, it has meaning only when it is an integer that is at least 0. The formula gives 3 at n = −1, but this cannot be interpreted as a step. Also, the data are only for n = 0 to 3, so the value at n = 10 is only a prediction that assumes the same quadratic rule continues.",
        "skill": "Compare first and second differences and ratios, write a quadratic model, and explain the limits of prediction and domain"
      },
      "zhHans": {
        "prompt": "在步数 n 为 0、1、2、3 时,测得的值是 3、5、9、15。(1) 比较一阶差、二阶差以及相邻值的比,从线性、指数、二次模型中选出合适的模型。(2) 写出该模型的式子,并预测 n = 4 和 n = 10 时的值。(3) 因为 n 是步数,说明这个式子可以使用的范围以及预测的局限。",
        "answer": "(1) 二次模型 (2) f(n) = n² + n + 3,f(4) = 23,f(10) = 113 (3) n 只有在不小于 0 的整数步数时才有意义,而数据范围 (0 到 3) 之外的 n = 10 的值,取决于同样的规律会继续的假设。",
        "solution": "(1) 一阶差为 5 − 3 = 2,9 − 5 = 4,15 − 9 = 6,不固定,所以不是线性。比 5/3、9/5、15/9 不固定,所以也不是指数。二阶差为 4 − 2 = 2,6 − 4 = 2,固定不变,所以是二次模型。(2) 在 f(n) = an² + bn + c 中,二阶差是 2a,所以 2a = 2,a = 1。因为 f(0) = 3,所以 c = 3。因为 f(1) = 1 + b + 3 = 5,所以 b = 1。因此 f(n) = n² + n + 3。检验:f(2) = 4 + 2 + 3 = 9,f(3) = 9 + 3 + 3 = 15,与表相同。f(4) = 16 + 4 + 3 = 23,一阶差为 8,与 15 + 8 = 23 也一致。f(10) = 100 + 10 + 3 = 113。(3) n 是步数,所以只有当它是不小于 0 的整数时才有意义。从式子看,n = −1 时得 3,但不能解释为某一步。此外,数据只有 n = 0 到 3,所以 n = 10 的值只是假设同样的二次规律继续下去的预测。",
        "skill": "比较一阶差、二阶差和比,建立二次模型的式子,并解释预测与定义域的局限"
      }
    }
  }
]);});
