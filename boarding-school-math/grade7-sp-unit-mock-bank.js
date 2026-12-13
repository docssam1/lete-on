(function (root) {
  "use strict";

  const tr = (ko, en, zh) => Object.freeze({ ko, en, "zh-Hans": zh });

  function item(id, standard, focus, prompt, choices, answer, solution, dotPlot) {
    const question = { id, standard, focus, prompt, choices: Object.freeze(choices), answer, solution };
    if (dotPlot) {
      const groups = Object.freeze(dotPlot.groups.map(group => Object.freeze(group)));
      question.dotPlot = Object.freeze({ groups, alt: dotPlot.alt });
    }
    return Object.freeze(question);
  }

  function exam(id, clusterId, title, standards, items) {
    return Object.freeze({
      id, clusterId, title, grade: 7, formVersion: "2026-12-13-v1", durationMinutes: 20,
      standards: Object.freeze(standards), items: Object.freeze(items),
      rangeNote: tr("이 결과로 다시 볼 개념을 골라 보세요.", "Use these results to choose which concepts to review.", "根据本次结果选择需要复习的概念。")
    });
  }

  const exams = Object.freeze({
    "7.SP.A": exam("gfield-grade7-sp-a-mock-v1", "7.SP.A",
      tr("표본과 모집단 모의고사", "Samples and Populations Mock Exam", "样本与总体模拟测验"), ["7.SP.A.1","7.SP.A.2"], [
      item("sp-a-m01", "7.SP.A.1",
        tr("모집단과 표본 구분하기", "Distinguishing a population from a sample", "区分总体与样本"),
        tr("한 학군에는 현재 480명의 7학년 학생이 있습니다. 이 학생들 가운데 무작위로 48명을 뽑아 통학 방법을 물었습니다. 모집단과 표본을 바르게 짝지은 것은 무엇인가요?", "A school district currently has 480 Year 7 students. A random sample of 48 is asked how they travel to school. Which choice correctly identifies the population and sample?", "某学区目前有480名七年级学生。从中随机抽取48人，询问他们的通学方式。哪一项正确区分了总体和样本？"),
        [
          tr("모집단은 480명 전체이고, 표본은 무작위로 뽑은 48명입니다.", "The population is all 480 students, and the sample is the 48 randomly selected students.", "总体是全部480名学生，样本是随机抽取的48名学生。"),
          tr("모집단은 48명이고, 표본은 480명 전체입니다.", "The population is 48 students, and the sample is all 480.", "总体是48名学生，样本是全部480名学生。"),
          tr("모집단과 표본은 모두 무작위로 뽑은 48명입니다.", "Both the population and the sample are the 48 randomly selected students.", "总体和样本都是随机抽取的48名学生。"),
          tr("모집단은 480명 중 학교에 온 학생이고, 표본은 학군의 모든 7학년 학생입니다.", "The population is the students who came to school, and the sample is every Year 7 student in the district.", "总体是当天到校的学生，样本是学区全部七年级学生。")
        ],
        0,
        tr("조사에서 알고 싶은 대상은 학군의 현재 480명 전원입니다. 그중 실제로 질문을 받은 무작위 48명이 표본입니다.", "The group of interest is all 480 current Year 7 students. The 48 randomly selected students who were actually questioned form the sample.", "研究对象是学区目前全部480名七年级学生。实际接受询问的随机抽取48人构成样本。")
      ),
      item("sp-a-m02", "7.SP.A.1",
        tr("무작위 표본 추출 방법", "Choosing a random sampling method", "选择随机抽样方法"),
        tr("학생 가정의 통근 시간을 알아보려 합니다. 학교에는 모든 가정의 주소가 적힌 완전한 목록과 난수 생성기가 있습니다. 모집단 전체에서 무작위 표본을 뽑는 방법은 무엇인가요?", "A school wants to learn about student households' commute times. It has a complete list of all household addresses and a random-number generator. Which method selects a random sample from the full population?", "学校想了解学生家庭的通勤时间。学校有完整的家庭地址名单和随机数生成器。哪种方法能从整个总体中随机抽样？"),
        [
          tr("목록의 처음부터 편한 순서대로 가정을 골라 조사합니다.", "Survey households in a convenient order starting at the top of the list.", "从名单开头开始，按方便的顺序选择家庭调查。"),
          tr("주소 목록의 각 가정에 번호를 붙이고 난수 생성기로 번호를 뽑아 해당 가정을 조사합니다.", "Number every household on the address list, use the generator to select numbers, and survey those households.", "给地址名单中的每户编号，用随机数生成器抽取编号，再调查对应家庭。"),
          tr("가장 가까운 거리의 가정만 조사하고 그중 일부를 무작위로 고릅니다.", "Survey only nearby households and randomly choose some of those.", "只调查距离最近的家庭，再从中随机挑选一部分。"),
          tr("답장을 빨리 보낸 가정부터 목표 인원만큼 조사합니다.", "Survey the first households that reply until the target number is reached.", "按回复先后调查家庭，达到目标人数就停止。")
        ],
        1,
        tr("전체 주소 목록에 있는 모든 가정에 선택 기회를 주고 무작위 번호로 뽑으면 모집단 전체에서 무작위 표본을 얻습니다.", "Randomly selecting numbers from the complete address list gives every household in the population a chance to be selected.", "从完整地址名单中随机抽取编号，使总体中的每户都有机会入选。")
      ),
      item("sp-a-m03", "7.SP.A.1",
        tr("표본 편향의 원인 찾기", "Identifying a source of sampling bias", "找出抽样偏差的来源"),
        tr("학교 전체 학생이 한 달 동안 읽은 책의 수를 추정하려고 합니다. 조사자가 도서관을 이용하는 학생에게만 질문했습니다. 이 표본이 전체 학생을 체계적으로 빠뜨릴 가능성이 큰 집단은 누구인가요?", "A researcher wants to estimate how many books all students read in a month, but asks only students who visit the library. Which group is this sample most likely to systematically miss?", "研究者想估计全校学生一个月读书的数量，却只询问到访图书馆的学生。这个样本最可能系统性地漏掉哪一类学生？"),
        [
          tr("도서관에 온 학생 중 책을 빌린 학생", "Students who borrowed books after visiting the library", "到访图书馆并借书的学生"),
          tr("조사 시간에 도서관에 있던 학생", "Students who were in the library at the survey time", "调查时在图书馆里的学生"),
          tr("한 달 동안 도서관을 이용하지 않는 학생", "Students who do not use the library during that month", "当月不使用图书馆的学生"),
          tr("도서관을 자주 이용하는 학생", "Students who use the library often", "经常使用图书馆的学生")
        ],
        2,
        tr("도서관에서만 조사하면 도서관에 오지 않는 학생은 선택될 수 없습니다. 이들은 읽은 책 수가 다를 수도 있어 전체 학생의 경험을 대표하지 못할 수 있습니다.", "A library-only survey cannot select students who do not visit the library. Their reading may differ, so the sample may not represent all students.", "只在图书馆调查，未到访的学生就没有入选机会。他们的阅读情况可能不同，因此样本未必代表全体学生。")
      ),
      item("sp-a-m04", "7.SP.A.1",
        tr("무작위 표본의 변동 해석하기", "Interpreting variation in random samples", "解释随机样本的差异"),
        tr("같은 학교에서 같은 크기의 무작위 표본 두 개를 따로 뽑아 방과 후 활동을 물었습니다. 두 표본의 응답 비율이 조금 달랐습니다. 이 차이에 대한 가장 타당한 해석은 무엇인가요?", "Two separate random samples of the same size are drawn from the same school and asked about after-school activities. Their response proportions differ somewhat. What is the most reasonable interpretation?", "从同一所学校分别抽取两个等大的随机样本，询问课后活动。两个样本的回答比例略有不同。对这种差异最合理的解释是什么？"),
        [
          tr("표본 크기가 같으면 두 표본의 비율은 반드시 같아야 하므로 조사에 오류가 있습니다.", "Equal sample sizes require equal proportions, so one survey must contain an error.", "样本量相同就必须得到相同比例，因此其中一次调查一定有错误。"),
          tr("무작위 표본이라면 표본 비율은 언제나 모집단 비율과 정확히 같습니다.", "A random sample always has exactly the same proportion as the population.", "只要是随机样本，样本比例就总与总体比例完全相同。"),
          tr("두 표본의 차이는 모집단의 비율이 조사 사이에 변했다는 것을 증명합니다.", "The difference proves that the population proportion changed between the surveys.", "两个样本的差异证明了两次调查之间总体比例发生了变化。"),
          tr("무작위 표본도 우연한 표본 변동이 있어 서로 다를 수 있으며, 어느 한 표본도 모집단을 정확히 재현한다고 보장되지는 않습니다.", "Random samples can differ because of sampling variability. Neither is guaranteed to reproduce the population exactly.", "随机样本会因抽样变异而不同。不能保证任何一个样本都精确重现总体。")
        ],
        3,
        tr("무작위로 뽑아도 표본마다 포함되는 사람이 달라 결과가 달라질 수 있습니다. 표본은 모집단의 정확한 복사본이 아닙니다.", "Even random samples can contain different people and produce different results. A sample is not an exact copy of its population.", "即使随机抽样，每个样本包含的人也可能不同，结果因而不同。样本并非总体的精确复制。")
      ),
      item("sp-a-m05", "7.SP.A.2",
        tr("표본 비율로 모집단 추정하기", "Estimating a population count from a sample proportion", "用样本比例估计总体数量"),
        tr("행사 참석 계획을 묻는 무작위 표본 60명 중 18명이 참석할 계획이라고 답했습니다. 전체 학생이 450명이라면 같은 비율을 적용한 추정 참석 인원은 얼마인가요?", "In a random sample of 60 students, 18 plan to attend an event. If the school has 450 students, how many attendees does the sample proportion estimate?", "在询问活动出席计划的60人随机样本中，18人计划参加。全校有450名学生，按样本比例估计有多少人参加？"),
        [
          tr("135명", "135 students", "135人"),
          tr("90명", "90 students", "90人"),
          tr("180명", "180 students", "180人"),
          tr("225명", "225 students", "225人")
        ],
        0,
        tr("표본 비율은 18/60 = 0.30입니다. 전체에 적용하면 0.30 × 450 = 135명이므로 추정치는 135명입니다.", "The sample proportion is 18/60 = 0.30. Applying it to 450 students gives 0.30 × 450 = 135 students.", "样本比例为18/60 = 0.30。应用到450名学生，得到0.30 × 450 = 135人。")
      ),
      item("sp-a-m06", "7.SP.A.2",
        tr("다른 맥락에서 표본 비율 적용하기", "Applying a sample proportion in a different context", "在不同情境中应用样本比例"),
        tr("동아리 회원 336명 중 무작위 표본 56명을 조사했더니 14명이 토요일 모임에 올 수 있다고 답했습니다. 같은 비율이라면 전체 회원 중 몇 명이 올 수 있다고 추정하나요?", "A random sample of 56 from a club's 336 members finds that 14 can attend a Saturday meeting. At the same rate, how many members are estimated to be able to attend?", "从社团336名成员中随机抽取56人调查，其中14人能参加周六聚会。按相同比例估计，全体成员中有多少人能参加？"),
        [
          tr("56명", "56 members", "56人"),
          tr("84명", "84 members", "84人"),
          tr("112명", "112 members", "112人"),
          tr("168명", "168 members", "168人")
        ],
        1,
        tr("표본에서 참석 가능한 비율은 14/56 = 1/4입니다. 전체 회원의 1/4은 336 ÷ 4 = 84명이므로 약 84명으로 추정합니다.", "The sample proportion is 14/56 = 1/4. One-fourth of 336 members is 336 ÷ 4 = 84.", "样本中能参加的比例是14/56 = 1/4。336名成员的四分之一是336 ÷ 4 = 84人。")
      ),
      item("sp-a-m07", "7.SP.A.2",
        tr("반복 표본 추정치 비교하기", "Comparing estimates from repeated samples", "比较重复抽样的估计值"),
        tr("학생 200명 중 특정 선호를 가진 학생 수를 추정하려고, 매번 새로 무작위 추출한 25명씩 세 표본을 조사했습니다. 각 표본에서 해당 선호를 가진 학생은 차례로 9명, 12명, 15명이었습니다. 세 표본의 추정 인원과 가장 큰 추정치와 가장 작은 추정치의 차이를 바르게 나타낸 것은 무엇인가요?", "To estimate a preference among 200 students, three fresh random samples of 25 are taken, resetting eligibility for each independent sample. The numbers with the preference are 9, 12, and 15. Which choice gives the three population estimates and the difference between the largest and smallest?", "为估计200名学生中某种偏好的人数，每次都重新随机抽取25人，进行三次独立抽样。三组中有该偏好的人数依次为9、12、15。哪一项给出三次总体估计值及最大与最小估计值之差？"),
        [
          tr("72명, 96명, 120명. 차이는 48명보다 큽니다.", "72, 96, and 120 students. The difference is greater than 48", "72人、96人、120人。差大于48人"),
          tr("9명, 12명, 15명. 차이는 6명", "9, 12, and 15 students. The difference is 6", "9人、12人、15人。差为6人"),
          tr("72명, 96명, 120명. 차이는 48명", "72, 96, and 120 students. The difference is 48", "72人、96人、120人。差为48人"),
          tr("72명, 96명, 120명. 세 추정치는 같아야 합니다.", "72, 96, and 120 students. The three estimates must be equal", "72人、96人、120人。三次估计必须相同")
        ],
        2,
        tr("각 표본 비율을 200명에 적용하면 9/25 × 200 = 72, 12/25 × 200 = 96, 15/25 × 200 = 120입니다. 범위는 120 − 72 = 48명입니다. 매번 새로 뽑아도 추정치는 달라질 수 있습니다.", "Scale each sample proportion to 200: 9/25 × 200 = 72, 12/25 × 200 = 96, and 15/25 × 200 = 120. The range is 120 − 72 = 48. Fresh samples can still give different estimates.", "将各样本比例乘以200：9/25 × 200 = 72，12/25 × 200 = 96，15/25 × 200 = 120。极差为120 − 72 = 48人。每次重新抽样，估计值仍可能不同。")
      ),
      item("sp-a-m08", "7.SP.A.2",
        tr("여러 표본 추정치 해석하기", "Interpreting estimates from several samples", "解释多个样本的估计值"),
        tr("400명의 학생을 대상으로, 매번 새로 뽑은 무작위 표본 40명씩 세 번 조사했습니다. 해당 활동을 한다고 답한 인원은 각각 12명, 17명, 21명이었습니다. 세 모집단 추정치와 자료가 뒷받침하는 해석을 모두 바르게 고른 것은 무엇인가요?", "For a population of 400 students, three fresh random samples of 40 are taken independently. The numbers reporting an activity are 12, 17, and 21. Which choice gives all three population estimates and a supported interpretation?", "总体为400名学生，独立地每次重新随机抽取40人，共抽样三次。报告参加某活动的人数分别为12、17、21。哪一项给出三次总体估计值及数据支持的解释？"),
        [
          tr("120명, 170명, 210명이며, 참인 모집단 수는 반드시 이 셋 중 하나입니다.", "120, 170, and 210. The true population count must be one of these three.", "120人、170人、210人。真实总体人数必定是这三个数之一。"),
          tr("12명, 17명, 21명이며, 표본이 새로 뽑혔으므로 이 값들이 모집단 수입니다.", "12, 17, and 21. Because the samples are fresh, these are the population counts.", "12人、17人、21人。因为样本是重新抽取的，这些就是总体人数。"),
          tr("각 추정치는 170명이고, 무작위 표본의 추정치는 모두 같아야 합니다.", "Each estimate is 170, because estimates from random samples must all be equal.", "每次估计都是170人，因为随机样本的估计值必须相同。"),
          tr("120명, 170명, 210명이며, 세 추정치는 표본 변동 때문에 서로 달라질 수 있습니다.", "120, 170, and 210. The estimates can differ because of sampling variability.", "120人、170人、210人。抽样变异可能使估计值不同。")
        ],
        3,
        tr("각 비율에 400을 곱하면 12/40 × 400 = 120, 17/40 × 400 = 170, 21/40 × 400 = 210입니다. 이는 표본에 따른 추정치이며 실제 모집단 수가 반드시 이 값 중 하나라고 단정할 수 없습니다.", "Multiplying each proportion by 400 gives 120, 170, and 210. These are sample-based estimates. The true population count is not guaranteed to equal one of them.", "各比例乘以400，得到120、170、210。这些是基于样本的估计，不能断定真实总体人数必定等于其中之一。")
      )
    ]),
    "7.SP.B": exam("gfield-grade7-sp-b-mock-v1", "7.SP.B",
      tr("두 집단의 분포 비교 모의고사", "Comparing Distributions of Two Groups Mock Exam", "比较两组分布模拟测验"), ["7.SP.B.3","7.SP.B.4"], [
      item("sp-b-m01", "7.SP.B.3",
        tr("두 분포의 공통 관측값", "Common observed values in two distributions", "两个分布的共同观测值"),
        tr("두 점그래프의 자료는 다음과 같습니다. 각 자료에서 서로 다른 관측값을 한 번씩만 셀 때, 두 자료에 공통으로 나타나는 값은 무엇인가요?", "The two dot plots show the data below. Counting each distinct observed value only once, which values occur in both data sets?", "两个点图的数据如下。每组中相同的观测值只计一次，哪些值同时出现在两组中？"),
        [
          tr("4, 5, 6", "4, 5, 6", "4、5、6"),
          tr("4, 5, 6, 6", "4, 5, 6, 6", "4、5、6、6"),
          tr("2, 3, 7, 8", "2, 3, 7, 8", "2、3、7、8"),
          tr("5, 6", "5, 6", "5、6")
        ],
        0,
        tr("첫째 자료의 서로 다른 값은 2, 3, 4, 5, 6이고 둘째는 4, 5, 6, 7, 8입니다. 공통값은 4, 5, 6입니다. 6이 반복되어도 서로 다른 값으로는 한 번만 셉니다.", "The distinct values are 2, 3, 4, 5, 6 and 4, 5, 6, 7, 8. Their common values are 4, 5, and 6. A repeated 6 is counted once as a distinct value.", "两组不同的值分别是2、3、4、5、6和4、5、6、7、8。共同值为4、5、6。值6虽然重复出现，作为不同值只计一次。"),
        { groups: [[2, 3, 4, 4, 5, 6], [4, 5, 6, 6, 7, 8]], alt: tr("점그래프의 첫째 자료는 2, 3, 4, 4, 5, 6이고, 둘째 자료는 4, 5, 6, 6, 7, 8입니다.", "The first dot-plot data set is 2, 3, 4, 4, 5, 6. The second is 4, 5, 6, 6, 7, 8.", "点图的第一组数据依次为2、3、4、4、5、6。第二组数据依次为4、5、6、6、7、8。") }
      ),
      item("sp-b-m02", "7.SP.B.3",
        tr("평균 차이를 MAD와 비교하기", "Comparing a mean difference with MAD", "将均值差与平均绝对偏差比较"),
        tr("두 집단의 평균은 각각 8분과 15분이고, 두 집단의 평균 절대 편차(MAD)는 각각 3.5분입니다. 두 평균의 차이는 공통 MAD의 몇 배인가요?", "Two groups have means of 8 minutes and 15 minutes, and each group has a mean absolute deviation (MAD) of 3.5 minutes. How many times the common MAD is the difference between the means?", "两个组的均值分别为8分钟和15分钟，两个组的平均绝对偏差（MAD）均为3.5分钟。两均值之差是共同MAD的几倍？"),
        [
          tr("1배", "1 time", "1倍"),
          tr("2배", "2 times", "2倍"),
          tr("3.5배", "3.5 times", "3.5倍"),
          tr("7배", "7 times", "7倍")
        ],
        1,
        tr("평균의 차이는 15 − 8 = 7분입니다. 7 ÷ 3.5 = 2이므로 평균 차이는 MAD의 2배입니다.", "The difference between the means is 15 − 8 = 7 minutes. Since 7 ÷ 3.5 = 2, it is 2 MADs.", "均值之差为15 − 8 = 7分钟。7 ÷ 3.5 = 2，因此均值之差是2个MAD。")
      ),
      item("sp-b-m03", "7.SP.B.3",
        tr("평균·MAD·겹치는 값 함께 해석하기", "Interpreting means, MAD, and an overlap", "综合解释均值、MAD与重叠值"),
        tr("점그래프에서 A의 평균은 3, B의 평균은 7이고, 두 집단의 평균절대편차(MAD)는 모두 1입니다. 평균 차이는 MAD의 몇 배이고, 두 집단에 공통으로 나타난 값은 무엇인가요?", "Group A has mean 3 and Group B has mean 7. Both have a mean absolute deviation (MAD) of 1. How many times the MAD is the difference between the means, and which value appears in both dot plots?", "A组的平均数为3，B组的平均数为7，两组的平均绝对偏差（MAD）都为1。两组平均数之差是MAD的几倍？两个点图中都出现了哪个数值？"),
        [
          tr("평균 차이는 4 MAD이고, 공통 관측값은 없습니다.", "The mean difference is 4 MADs, and there is no common observed value.", "均值差为4个MAD，没有共同观测值。"),
          tr("평균 차이는 2 MAD이고, 공통 관측값은 5입니다.", "The mean difference is 2 MADs, and the common observed value is 5.", "均值差为2个MAD，共同观测值为5。"),
          tr("평균 차이는 4 MAD이고, 공통 관측값은 5입니다.", "The mean difference is 4 MADs, and the common observed value is 5.", "均值差为4个MAD，共同观测值为5。"),
          tr("평균 차이는 4 MAD이고, 공통 관측값은 3과 7입니다.", "The mean difference is 4 MADs, and the common values are 3 and 7.", "均值差为4个MAD，共同观测值为3和7。")
        ],
        2,
        tr("평균 차이는 7 − 3 = 4이고 MAD는 1이므로 4 MAD입니다. 두 자료의 공통 관측값은 5 하나입니다.", "The mean difference is 7 − 3 = 4, and the MAD is 1, so the gap is 4 MADs. The only shared observed value is 5.", "均值差为7 − 3 = 4，MAD为1，所以相差4个MAD。两组唯一共同的观测值是5。"),
        { groups: [[1, 2, 3, 3, 4, 5], [5, 6, 7, 7, 8, 9]], alt: tr("점그래프의 첫째 자료는 1, 2, 3, 3, 4, 5이고, 둘째 자료는 5, 6, 7, 7, 8, 9입니다.", "The first dot-plot data set is 1, 2, 3, 3, 4, 5. The second is 5, 6, 7, 7, 8, 9.", "点图的第一组数据依次为1、2、3、3、4、5。第二组数据依次为5、6、7、7、8、9。") }
      ),
      item("sp-b-m04", "7.SP.B.3",
        tr("모양·산포·위치 비교하기", "Comparing shape, spread, and location", "比较形状、离散程度与位置"),
        tr("두 점그래프을 비교할 때 자료 A와 B의 분포를 가장 정확히 설명한 것은 무엇인가요?", "When comparing the two dot plots, which statement most accurately describes the distributions of A and B?", "比较两幅点图时，哪项最准确地描述了A、B两组分布？"),
        [
          tr("B의 산포가 더 크고 평균도 1만큼 오른쪽이며, 공통 관측값은 없습니다.", "B has greater spread and its mean is 1 unit to the right. There are no shared values.", "B的离散程度更大，均值也向右1个单位。两组没有共同值。"),
          tr("모양과 산포는 비슷하고 B의 분포는 A보다 1만큼 오른쪽으로 이동했으며, 두 자료의 공통 관측값은 4와 5입니다.", "Their shapes and spreads are similar. B is shifted 1 unit to the right of A, and their common values are 4 and 5.", "两组形状和离散程度相近。B比A向右移动1个单位，共同观测值为4和5。"),
          tr("B가 왼쪽으로 1만큼 이동했고, 공통 관측값은 5와 6입니다.", "B is shifted 1 unit to the left, and the common values are 5 and 6.", "B向左移动1个单位，共同观测值为5和6。"),
          tr("모양과 산포는 비슷하고 B가 1만큼 오른쪽이며, 공통 관측값은 4, 5, 6입니다.", "Their shapes and spreads are similar and B is 1 unit to the right. Their common values are 4, 5, and 6.", "两组形状和离散程度相近，B向右1个单位。共同观测值为4、5、6。")
        ],
        3,
        tr("A의 모든 값에 1을 더하면 B가 됩니다. 따라서 모양과 산포는 같고 B가 오른쪽으로 1만큼 이동했습니다. 두 그래프에 모두 점이 있는 값은 4, 5, 6입니다.", "Adding 1 to every value in A gives B. The shape and spread are unchanged, and B is one unit to the right. Both plots have dots at 4, 5, and 6.", "A组每个数值加1就得到B组。两组的形状和离散程度相同，B组的位置向右移1个单位。两个点图都在4、5、6处有点。"),
        { groups: [[3, 4, 4, 5, 5, 6], [4, 5, 5, 6, 6, 7]], alt: tr("점그래프의 첫째 자료는 3, 4, 4, 5, 5, 6이고, 둘째 자료는 4, 5, 5, 6, 6, 7입니다.", "The first dot-plot data set is 3, 4, 4, 5, 5, 6. The second is 4, 5, 5, 6, 6, 7.", "点图的第一组数据依次为3、4、4、5、5、6。第二组数据依次为4、5、5、6、6、7。") }
      ),
      item("sp-b-m05", "7.SP.B.4",
        tr("표본 평균으로 두 집단 비교하기", "Comparing groups using sample means", "用样本均值比较两组"),
        tr("무작위로 뽑은 두 학생 집단에서 평균 통학 시간이 A는 28분, B는 32분입니다. 평균절대편차(MAD)는 두 집단 모두 6분입니다. 이 자료에서 알 수 있는 내용은 무엇인가요?", "In random samples of two groups of students, the mean travel times are 28 minutes for A and 32 minutes for B. Both samples have a mean absolute deviation (MAD) of 6 minutes. Which conclusion is supported?", "从两组学生中随机抽样，得到A组平均通学时间为28分钟，B组为32分钟。两个样本的平均绝对偏差（MAD）都为6分钟。哪项结论得到这些数据的支持？"),
        [
          tr("B의 표본 평균은 4분 더 길고 MAD는 같습니다. 이 요약만으로 학생 한 명씩의 통학 시간을 비교할 수는 없습니다.", "B's sample mean is 4 minutes higher and the samples have the same MAD. The summaries do not rank individual students' travel times.", "B组的样本平均数高4分钟，两组的MAD相同。这些汇总数据无法确定每位学生的通学时间顺序。"),
          tr("B 표본의 평균이 더 크므로 B의 모든 학생은 A의 모든 학생보다 오래 통학합니다.", "Because B's sample mean is larger, every student in B travels longer than every student in A.", "因为B样本均值较大，所以B组每位学生都比A组每位学生通勤更久。"),
          tr("표본 평균이 다르므로 모집단 평균도 반드시 정확히 4분 차이가 납니다.", "The sample means differ, so the population means must differ by exactly 4 minutes.", "样本均值不同，因此总体均值必定恰好相差4分钟。"),
          tr("표본 평균만으로는 두 표본의 평균이 어느 쪽이 큰지 알 수 없습니다.", "The sample means alone do not tell which sample average is larger.", "仅凭样本均值无法判断哪组样本均值更大。")
        ],
        0,
        tr("평균 차이는 32 − 28 = 4분이고 두 MAD는 모두 6분입니다. 평균은 중심을, MAD는 평균에서 떨어진 거리의 평균을 나타냅니다. 이 두 값만으로 학생 한 명씩의 통학 시간을 비교할 수는 없습니다.", "The means differ by 32 − 28 = 4 minutes and both MADs are 6 minutes. The mean describes the center. The MAD describes the average distance from the mean. Neither summary identifies all the individual travel times.", "两个平均数相差32 − 28 = 4分钟，MAD都是6分钟。平均数描述数据的中心，MAD表示数据与平均数之间距离的平均值。这两个汇总值不能给出每位学生的通学时间。")
      ),
      item("sp-b-m06", "7.SP.B.4",
        tr("사분위수 범위로 산포 비교하기", "Comparing spread with interquartile ranges", "用四分位距比较离散程度"),
        tr("두 무작위 표본의 통학 시간을 비교합니다. A의 제1사분위수와 제3사분위수는 12분과 20분이고, B는 14분과 25분입니다. 사분위범위(IQR)와 중간 절반의 산포를 바르게 비교한 것은 무엇인가요?", "For travel times in two independent random samples, the quartile intervals are [12, 20] minutes for A and [14, 25] for B. Which choice gives the IQRs and compares the spread of the middle halves correctly?", "两个独立随机样本的通勤时间四分位区间分别为A组[12, 20]分钟、B组[14, 25]分钟。哪一项正确给出IQR并比较中间一半数据的离散程度？"),
        [
          tr("A의 IQR은 8분, B는 11분이므로 A의 중간 절반이 더 분산되어 있습니다.", "A's IQR is 8 minutes and B's is 11, so A's middle half is more spread out.", "A组IQR为8分钟，B组为11分钟，因此A组中间一半数据更分散。"),
          tr("A의 IQR은 8분, B는 11분이므로 B의 중간 절반이 더 넓게 퍼져 있습니다.", "A's IQR is 8 minutes and B's is 11, so B's middle half is more spread out.", "A组IQR为8分钟，B组为11分钟，因此B组中间一半数据更分散。"),
          tr("A의 IQR은 32분, B는 39분이므로 B의 중간 절반이 더 분산되어 있습니다.", "A's IQR is 32 minutes and B's is 39, so B's middle half is more spread out.", "A组IQR为32分钟，B组为39分钟，因此B组中间一半数据更分散。"),
          tr("A의 IQR은 8분, B는 11분이므로 중간 절반의 산포는 같습니다.", "A's IQR is 8 minutes and B's is 11, so the middle halves have equal spread.", "A组IQR为8分钟，B组为11分钟，因此两组中间一半的离散程度相同。")
        ],
        1,
        tr("IQR은 제3사분위수에서 제1사분위수를 뺀 값입니다. A는 20 − 12 = 8분, B는 25 − 14 = 11분이므로 B의 중간 절반이 더 넓게 퍼져 있습니다.", "IQR is Q3 − Q1. A has 20 − 12 = 8 minutes and B has 25 − 14 = 11 minutes, so B's middle half is more spread out.", "IQR等于Q3 − Q1。A组为20 − 12 = 8分钟，B组为25 − 14 = 11分钟，因此B组中间一半数据分布更广。")
      ),
      item("sp-b-m07", "7.SP.B.4",
        tr("겹치는 관측값이 있는 표본 평균 비교", "Comparing sample means when observations overlap", "观测值重叠时比较样本均值"),
        tr("두 개의 무작위 표본 점그래프을 봅니다. 자료가 뒷받침하는 신중한 비교는 무엇인가요?", "Use the dot plots for two random samples. Which cautious comparison is supported by the data?", "观察两个随机样本的点图。数据支持哪项审慎的比较？"),
        [
          tr("B의 표본 평균이 더 높으므로 B의 모든 값이 A의 모든 값보다 큽니다.", "B has the higher sample mean, so every B value is greater than every A value.", "B的样本均值较高，所以B组每个值都大于A组每个值。"),
          tr("두 표본은 6, 7, 9를 공유하므로 평균은 반드시 같습니다.", "The samples share 6, 7, and 9, so their means must be equal.", "两组共有6、7、9，因此均值必定相同。"),
          tr("B의 표본 평균이 더 높지만, 두 표본에는 공통 관측값이 있어 개인별 값이 완전히 분리되지는 않습니다.", "B has the higher sample mean, but the samples share observed values, so individual values are not completely separated.", "B的样本均值较高，但两组有共同观测值，因此个体数据并未完全分开。"),
          tr("B의 표본 평균은 A보다 낮고, 공통 관측값은 6과 9뿐입니다.", "B's sample mean is lower than A's, and their only common values are 6 and 9.", "B的样本均值低于A，且共同值只有6和9。")
        ],
        2,
        tr("A의 평균은 6, B의 평균은 8입니다. 공통 관측값은 6, 7, 9이므로 B의 중심이 높다는 비교는 가능하지만 개인별 값이 모두 분리된 것은 아닙니다.", "The means are 6 for A and 8 for B. They share 6, 7, and 9, so B has a higher center in these samples, but individual values are not all separated.", "A组均值为6，B组为8。两组共有6、7、9，因此样本中B组中心位置较高，但个体值并未全部分开。"),
        { groups: [[4, 5, 5, 6, 7, 9], [6, 7, 7, 8, 9, 11]], alt: tr("점그래프의 첫째 자료는 4, 5, 5, 6, 7, 9이고, 둘째 자료는 6, 7, 7, 8, 9, 11입니다.", "The first dot-plot data set is 4, 5, 5, 6, 7, 9. The second is 6, 7, 7, 8, 9, 11.", "点图的第一组数据依次为4、5、5、6、7、9。第二组数据依次为6、7、7、8、9、11。") }
      ),
      item("sp-b-m08", "7.SP.B.4",
        tr("중앙값과 IQR로 요약 비교하기", "Comparing summaries with medians and IQRs", "用中位数和IQR比较摘要"),
        tr("두 독립 무작위 표본의 요약값은 A의 중앙값 14, IQR 3이고 B의 중앙값 16, IQR 9입니다. 이 요약값이 말해 주는 것을 가장 정확히 설명한 것은 무엇인가요?", "Two independent random samples have these summaries: A has median 14 and IQR 3. B has median 16 and IQR 9. Which statement most accurately describes what these summaries show?", "两个独立随机样本的摘要如下：A组中位数为14、IQR为3。B组中位数为16、IQR为9。哪项最准确地说明这些摘要所显示的内容？"),
        [
          tr("B의 중앙값과 IQR이 더 크므로 B의 모든 값이 A의 모든 값보다 높습니다.", "Because B's median and IQR are larger, every B value is higher than every A value.", "因为B的中位数和IQR都较大，所以B组每个值都高于A组每个值。"),
          tr("B의 중앙값은 더 높지만 IQR이 더 크므로 B의 중간 절반은 더 모여 있습니다.", "B has a higher median, and its larger IQR means its middle half is more tightly clustered.", "B的中位数较高，但IQR更大意味着B组中间一半数据更集中。"),
          tr("중앙값은 같고 B의 중간 절반만 더 넓게 퍼져 있습니다.", "The medians are equal, and only B's middle half is more spread out.", "两组中位数相同，只有B组中间一半数据更分散。"),
          tr("B의 중앙값이 더 높고 중간 절반의 산포도 더 크지만, 모든 B 관측값이 모든 A 관측값보다 높다고 할 수는 없습니다.", "B has a higher median and a more spread-out middle half, but this does not mean every B observation exceeds every A observation.", "B的中位数较高，中间一半数据也更分散，但不能据此说B的每个观测值都高于A的每个观测值。")
        ],
        3,
        tr("16은 14보다 커서 B의 중앙값이 더 높습니다. IQR 9는 3보다 커서 B의 중간 50%가 더 넓게 퍼져 있습니다. 요약값은 모든 개별 관측값의 순서를 알려 주지 않습니다.", "Since 16 > 14, B's median is higher. Its IQR of 9 exceeds 3, so its middle 50% is more spread out. These summaries do not order every individual observation.", "16大于14，因此B的中位数更高。B的IQR为9，大于3，所以中间50%数据更分散。这些摘要不能确定每个个体观测值的大小顺序。")
      )
    ]),
    "7.SP.C.models": exam("gfield-grade7-sp-c-models-mock-v1", "7.SP.C.models",
      tr("확률 모형과 모의실험 모의고사", "Probability Models and Simulation Mock Exam", "概率模型与模拟试验模拟测验"), ["7.SP.C.5","7.SP.C.6","7.SP.C.7b","7.SP.C.8c"], [
      item("sp-cm-m01", "7.SP.C.5",
        tr("같은 가능성의 결과로 확률 구하기", "Finding probability from equally likely outcomes", "用等可能结果求概率"),
        tr("주머니에는 크기와 모양이 같은 카드 6장이 있고, 빨강 3장, 파랑 2장, 노랑 1장입니다. 카드 한 장을 무작위로 뽑을 때 빨강이 나올 확률은 얼마인가요?", "A bag contains 6 identical-size cards: 3 red, 2 blue, and 1 yellow. One card is chosen at random. What is the probability of red?", "袋中有6张大小相同的卡片：红色3张、蓝色2张、黄色1张。随机抽取一张，抽到红色的概率是多少？"),
        [
          tr("1/2", "1/2", "1/2"),
          tr("1/3", "1/3", "1/3"),
          tr("2/3", "2/3", "2/3"),
          tr("1/6", "1/6", "1/6")
        ],
        0,
        tr("카드 6장 중 빨간색은 3장입니다. 각 카드를 뽑을 가능성이 같으므로 빨간색이 나올 확률은 3/6 = 1/2입니다.", "There are 3 red cards among 6 equally likely cards. The probability is 3/6 = 1/2.", "6张等可能的卡片中有3张红色。概率等于有利结果数除以所有等可能结果数，即3/6 = 1/2。")
      ),
      item("sp-cm-m02", "7.SP.C.5",
        tr("0과 1 사이 확률 해석하기", "Interpreting a probability between 0 and 1", "解释介于0和1之间的概率"),
        tr("네 사건의 확률은 0, 0.18, 0.74, 1입니다. 불가능하지도 확실하지도 않으면서 가장 일어날 가능성이 큰 사건의 확률은 무엇인가요?", "Four events have probabilities 0, 0.18, 0.74, and 1. What is the probability of the most likely event that is neither impossible nor certain?", "四个事件的概率分别为0、0.18、0.74和1。既非不可能也非必然、且最可能发生的事件，其概率是多少？"),
        [
          tr("0", "0", "0"),
          tr("0.74", "0.74", "0.74"),
          tr("0.18", "0.18", "0.18"),
          tr("1", "1", "1")
        ],
        1,
        tr("불가능한 사건의 확률은 0이고 확실한 사건은 1입니다. 남은 값 중 더 큰 0.74가 가장 가능성이 큽니다.", "An impossible event has probability 0 and a certain event has probability 1. Of the remaining values, 0.74 is greater than 0.18.", "不可能事件的概率为0，必然事件的概率为1。其余数值中，0.74大于0.18，因此最可能。")
      ),
      item("sp-cm-m03", "7.SP.C.6",
        tr("시행 횟수가 다른 실험 결과 비교하기", "Comparing experiments with different numbers of trials", "比较试验次数不同的实验结果"),
        tr("같은 무작위 과정에서 짧은 실험은 20회 중 9회, 긴 실험은 200회 중 84회 사건이 일어났습니다. 실제 확률의 가장 좋은 추정값은 무엇인가요?", "For the same random process, a short experiment has 9 successes in 20 trials and a longer one has 84 in 200 trials. What is the best estimate of the actual probability?", "对同一随机过程，短实验20次中成功9次，长实验200次中成功84次。实际概率的最佳估计是多少？"),
        [
          tr("0.45", "0.45", "0.45"),
          tr("0.20", "0.20", "0.20"),
          tr("0.42", "0.42", "0.42"),
          tr("0.84", "0.84", "0.84")
        ],
        2,
        tr("짧은 실험의 상대도수는 9/20 = 0.45이고, 긴 실험은 84/200 = 0.42입니다. 같은 방법으로 더 많이 시행한 기록을 바탕으로 0.42를 추정값으로 사용합니다.", "The short-run proportion is 9/20 = 0.45. The longer-run proportion is 84/200 = 0.42. Use 0.42 because it is based on more trials of the same process.", "短实验的相对频率是9/20 = 0.45，长实验是84/200 = 0.42。两组试验采用同样的方法。长记录的试验次数更多，因此用0.42作为估计值。")
      ),
      item("sp-cm-m04", "7.SP.C.6",
        tr("예상 빈도와 실제 결과 구분하기", "Distinguishing expected counts from actual results", "区分预期次数与实际结果"),
        tr("한 시행에서 사건이 일어날 확률이 0.3인 실험을 150회 합니다. 예상되는 사건 횟수를 가장 알맞게 설명한 것은 무엇인가요?", "An event has probability 0.3 on each trial. The experiment is run 150 times. Which statement best describes the expected number of events?", "某事件每次试验发生的概率为0.3，试验进行150次。哪项最恰当地描述预期发生次数？"),
        [
          tr("정확히 45회이며, 실제 횟수도 반드시 45회입니다.", "Exactly 45 times, and the actual count must also be 45.", "恰好45次，实际次数也必定是45次。"),
          tr("약 50회이며, 0.3을 150에 더합니다.", "About 50 times, by adding 0.3 to 150.", "约50次，把0.3加到150上即可。"),
          tr("약 105회이며, 150에서 45를 뺍니다.", "About 105 times, by subtracting 45 from 150.", "约105次，用150减去45。"),
          tr("약 45회이며, 실제 횟수는 달라질 수 있습니다.", "About 45 times, though the actual count may differ.", "约45次，但实际次数可能不同。")
        ],
        3,
        tr("기대 횟수는 시행 횟수에 확률을 곱해 150 × 0.3 = 45입니다. 이는 장기적인 기대값이지 매번 정확히 45회가 된다는 보장은 아닙니다.", "The expected count is 150 × 0.3 = 45. This is an expectation, not a guarantee that every set of 150 trials has exactly 45 successes.", "预期次数为150 × 0.3 = 45。这是期望值，并不保证每组150次试验都恰好成功45次。")
      ),
      item("sp-cm-m05", "7.SP.C.7b",
        tr("관측 빈도에 맞는 확률 모형 선택하기", "Selecting a probability model from observed frequencies", "根据观测频率选择概率模型"),
        tr("90회의 실험에서 세 결과가 각각 18회, 27회, 45회 관측되었습니다. 이 결과에 맞는 확률 모형은 무엇인가요?", "In 90 trials, three outcomes are observed 18, 27, and 45 times. Which probability model matches these relative frequencies?", "90次试验中，三种结果分别出现18、27、45次。哪种概率模型与这些相对频率相符？"),
        [
          tr("[0.2, 0.3, 0.5]", "[0.2, 0.3, 0.5]", "[0.2, 0.3, 0.5]"),
          tr("[0.3, 0.3, 0.4]", "[0.3, 0.3, 0.4]", "[0.3, 0.3, 0.4]"),
          tr("[0.2, 0.5, 0.3]", "[0.2, 0.5, 0.3]", "[0.2, 0.5, 0.3]"),
          tr("[0.5, 0.2, 0.3]", "[0.5, 0.2, 0.3]", "[0.5, 0.2, 0.3]")
        ],
        0,
        tr("각 빈도를 90으로 나누면 18/90 = 0.2, 27/90 = 0.3, 45/90 = 0.5입니다. 순서를 유지하면 모형은 [0.2, 0.3, 0.5]입니다.", "Divide each count by 90: 18/90 = 0.2, 27/90 = 0.3, and 45/90 = 0.5. In the stated order, the model is [0.2, 0.3, 0.5].", "各次数除以90：18/90 = 0.2，27/90 = 0.3，45/90 = 0.5。按题目给出的顺序，模型为[0.2, 0.3, 0.5]。")
      ),
      item("sp-cm-m06", "7.SP.C.7b",
        tr("관찰 빈도로 만든 확률 모형 비교하기", "Comparing an observed model with equal probabilities", "比较观测频率模型与等可能模型"),
        tr("60번의 시행에서 A가 21번, B가 39번 나왔습니다. 관찰 결과로 만든 모형에서 A와 B의 확률은 각각 얼마이며, 이 모형의 B 확률은 두 결과가 등가능할 때보다 큰가요?", "Outcome A occurred 21 times and B occurred 39 times in 60 trials. Which choice gives the probabilities of A and B from the observations and compares the probability of B with an equally likely model?", "60次试验中，结果A出现21次，B出现39次。哪一项正确给出由观测结果估计的A和B的概率，并将B的概率与两种结果等可能时的概率作比较？"),
        [
          tr("A는 0.65, B는 0.35이고, B의 확률이 더 작습니다.", "A is 0.65 and B is 0.35, so B is less likely than in the equally likely model.", "A为0.65，B为0.35。B比等可能模型中的概率低。"),
          tr("A는 0.35, B는 0.65이고, B의 확률이 더 큽니다.", "A is 0.35 and B is 0.65, so B is more likely than in the equally likely model.", "A为0.35，B为0.65。B比等可能模型中的概率高。"),
          tr("A와 B는 모두 0.5이고, B의 확률은 같습니다.", "A and B are both 0.5, so B has the same probability in both models.", "A和B均为0.5，因此两个模型中B的概率相同。"),
          tr("A는 0.21, B는 0.39이고, B의 확률이 더 작습니다.", "A is 0.21 and B is 0.39, so B is less likely than in the equally likely model.", "A为0.21，B为0.39。B比等可能模型中的概率低。")
        ],
        1,
        tr("21/60 = 0.35이고 39/60 = 0.65입니다. 균등 모형의 0.5와 비교하면 A는 더 낮고 B는 더 높습니다. 두 확률의 합은 0.35 + 0.65 = 1입니다.", "The relative frequencies are 21/60 = 0.35 and 39/60 = 0.65. Compared with 0.5 each, the observed model gives A less and B more probability. The total is 1.", "相对频率为21/60 = 0.35和39/60 = 0.65。与各为0.5的均匀模型相比，观测模型给A的概率更低、给B的概率更高。两者之和为1。")
      ),
      item("sp-cm-m07", "7.SP.C.8c",
        tr("독립 시행 두 번에서 정확히 한 번 성공", "Exactly one success in two independent trials", "两次独立试验中恰好成功一次"),
        tr("두 번의 시행은 서로 독립이고, 각 시행의 성공 확률은 0.3입니다. 0부터 9까지 적힌 카드로 두 번 중 정확히 한 번 성공하는 경우를 모의실험하려면 어떻게 해야 하나요?", "Two trials are independent, each with a 0.3 probability of success. How can you use cards numbered 0 to 9 to simulate exactly one success in two trials?", "两次试验相互独立，每次成功的概率都是0.3。怎样用标有0至9的卡片模拟两次试验中恰好成功一次？"),
        [
          tr("복원하여 두 장을 뽑고, 두 장 모두 0, 1, 2 중 하나인 쌍을 셉니다.", "Draw twice with replacement. Count pairs with both digits in 0, 1, 2.", "有放回地抽取两次，统计两个数字都在0、1、2中的数对。"),
          tr("카드를 되돌려 넣지 않고 두 장을 뽑습니다. 한 장만 0, 1, 2 중 하나인 쌍을 셉니다.", "Draw twice without replacement. Count pairs with exactly one digit in 0, 1, 2.", "不放回地抽取两次，统计恰有一个数字在0、1、2中的数对。"),
          tr("카드를 되돌려 넣으며 두 장을 뽑습니다. 한 장만 0, 1, 2 중 하나인 쌍을 셉니다.", "Draw twice with replacement. Count pairs with exactly one digit in 0, 1, 2.", "有放回地抽取两次，统计恰有一个数字在0、1、2中的数对。"),
          tr("카드를 되돌려 넣으며 두 장을 뽑습니다. 한 장만 0, 1, 2, 3 중 하나인 쌍을 셉니다.", "Draw twice with replacement. Count pairs with exactly one digit in 0, 1, 2, 3.", "有放回地抽取两次，统计恰有一个数字在0、1、2、3中的数对。")
        ],
        2,
        tr("10장 중 0, 1, 2가 적힌 3장이 성공에 해당하므로 성공 확률은 3/10 = 0.3입니다. 첫 카드를 되돌려 넣으면 두 번째에도 같은 10장 중 뽑습니다. 한 쌍에 성공 숫자가 하나만 있을 때 셉니다.", "Three of the ten cards represent success, so the probability is 3/10 = 0.3. Replace the first card so the second draw uses the same ten cards. Count a pair when exactly one of its digits represents success.", "十张卡片中有三张表示成功，所以成功的概率为3/10 = 0.3。第一次抽取后放回，第二次仍从同样的十张卡片中抽取。每对数字中恰有一个表示成功时才计数。")
      ),
      item("sp-cm-m08", "7.SP.C.8c",
        tr("모의실험 결과에서 정확히 한 번 성공한 쌍 세기", "Counting pairs with exactly one simulated success", "统计模拟中恰好成功一次的数对"),
        tr("모의실험에서 나온 숫자 쌍은 02, 15, 37, 48, 62, 91, 76, 09, 84, 28입니다. 한 쌍의 두 자리는 각각 한 번의 뽑기를 뜻합니다. 0부터 3까지는 성공이고 4부터 9까지는 실패입니다. 정확히 한 번 성공한 쌍의 개수와 비율을 구하세요.", "The simulation produced these digit pairs: 02, 15, 37, 48, 62, 91, 76, 09, 84, 28. Each digit represents one draw. Digits 0 through 3 are successes and 4 through 9 are failures. How many pairs have exactly one success, and what fraction of all pairs is that?", "模拟得到这些数字对：02, 15, 37, 48, 62, 91, 76, 09, 84, 28。每个数字代表一次抽取。数字0至3表示成功，4至9表示失败。恰好成功一次的有几对，占全部数字对的几分之几？"),
        [
          tr("7쌍, 7/10", "7 pairs, 7/10", "7对，7/10"),
          tr("4쌍, 4/10", "4 pairs, 4/10", "4对，4/10"),
          tr("8쌍, 8/10", "8 pairs, 8/10", "8对，8/10"),
          tr("6쌍, 6/10", "6 pairs, 6/10", "6对，6/10")
        ],
        3,
        tr("정확히 한 번 성공한 쌍은 15, 37, 62, 91, 09, 28입니다. 따라서 전체 10쌍 중 6쌍이고 비율은 6/10입니다. 02는 두 자리 모두 성공이어서 제외합니다.", "The pairs with exactly one success are 15, 37, 62, 91, 09, 28. This is 6 out of 10 pairs, or 6/10. The pair 02 has two successes and is excluded.", "恰好成功一次的是15, 37, 62, 91, 09, 28，占全部十对中的六对，即6/10。02的两个数字都表示成功，所以不计入。")
      )
    ])
  });

  if (typeof module === "object" && module.exports) module.exports = exams;
  const selectedUnit = typeof document === "undefined" ? null : document.currentScript?.dataset.unit;
  if (Object.hasOwn(exams, selectedUnit)) root.GFIELDGrade7UnitMock = exams[selectedUnit];
})(typeof window === "undefined" ? globalThis : window);
