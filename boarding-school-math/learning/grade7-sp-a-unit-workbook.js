(function (root, factory) {
  let makeUnit;
  if (typeof module === "object" && module.exports) {
    makeUnit = require("./grade7-geometry-workbook-core.js").makeUnit;
  } else {
    makeUnit = root && root.GFIELDGrade7ChoiceWorkbookCore && root.GFIELDGrade7ChoiceWorkbookCore.makeUnit;
  }
  if (typeof makeUnit !== "function") throw new Error("G7_SP_A_CHOICE_WORKBOOK_CORE_MISSING");
  const value = factory(makeUnit);
  if (typeof module === "object" && module.exports) module.exports = value;
  if (root) root.GFIELDGrade7SPAUnitWorkbook = value;
})(typeof window !== "undefined" ? window : globalThis, function (makeUnit) {
  "use strict";

  const tr = function (ko, en, zh) { return [ko, en, zh]; };
  const sampleTables = {
    estimate: { size: 30, counts: [11, 13, 15] },
    variation: { size: 20, counts: [8, 10, 12] },
    recheck: { size: 20, counts: [7, 9, 12] }
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>\"]/g, function (character) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[character];
    });
  }

  function localized(value, locale) {
    const index = locale === "ko" ? 0 : locale === "zh-Hans" ? 2 : 1;
    return value[index];
  }

  function renderTable(item, locale) {
    if (!item || !item.visual) return "";
    const content = sampleTables[item.visual];
    if (!content) return "";
    const heading = localized(tr("표본", "Sample", "样本"), locale);
    const countHeading = localized(tr("조건에 해당한 사람 수", "People meeting the condition", "符合条件的人数"), locale);
    const caption = localized(tr("표본 크기 " + content.size + "명", "Sample size " + content.size, "样本大小 " + content.size + "人"), locale);
    const rows = content.counts.map(function (count, index) {
      const label = "ABC"[index];
      return "<tr><th scope=\"row\">" + label + "</th><td>" + count + "</td></tr>";
    }).join("");
    return '<table class="probability-outcomes"><caption>' + escapeHtml(caption) + '</caption><thead><tr><th scope="col">' +
      escapeHtml(heading) + '</th><th scope="col">' + escapeHtml(countHeading) +
      '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  const config = {
    cluster: "7.SP.A",
    range: "7.SP.A.1–2",
    title: tr("표본과 모집단", "Samples and populations", "样本与总体"),
    subtitle: tr(
      "모집단과 표본을 구분하고, 표본을 바르게 뽑아 비율로 전체 수를 추정하며, 표본마다 추정이 달라질 수 있음을 살펴봅니다.",
      "Distinguish populations from samples, use sound sampling to estimate a total from a proportion, and examine why estimates can vary from sample to sample.",
      "区分总体与样本，合理抽样并用比例估计总数，同时观察不同样本的估计为何会有差异。"
    ),
    scopeNotice: tr(
      "표본이 누구를 나타내는지 확인하고, 표본 비율로 전체 수를 어림한 뒤 추정의 차이와 한계를 설명해 보세요.",
      "Check whom a sample represents, estimate a total from its proportion, and explain how estimates can differ and what they cannot guarantee.",
      "判断样本代表谁，用样本比例估计总数，并说明估计为何不同以及它不能保证什么。"
    ),
    concepts: [
      {
        title: tr("모집단·표본·표본틀을 구분해요", "Distinguish the population, sample, and sampling frame", "区分总体、样本与抽样框"),
        body: tr(
          "모집단은 알고 싶은 대상 전체이고, 표본은 그중 실제로 조사한 일부입니다. 표본틀은 표본을 뽑을 때 사용하는 대상 목록입니다. 표본틀에서 빠진 사람은 뽑힐 수 없으므로, 목록이 모집단 전체를 제대로 담는지 먼저 확인해야 합니다. 조사에 답한 사람만 모집단이라고 부르는 것은 아닙니다.",
          "The population is the full group we want to learn about; a sample is the part actually studied. A sampling frame is the list used to select the sample. Anyone missing from that list cannot be selected, so check that the frame covers the population. People who answer a survey are not automatically the population.",
          "总体是我们想了解的全部对象，样本是实际调查的一部分。抽样框是用来抽取样本的名单。名单中遗漏的人无法被抽中，因此要先检查名单是否覆盖整个总体。回答问卷的人并不因此就成为总体。"
        ),
        example: tr(
          "도서관에 있는 만화책 120권의 쪽수를 알고 싶어요. 만화책 120권은 모집단이고, 목록에서 무작위로 뽑아 쪽수를 확인한 12권은 표본입니다.",
          "You want to learn about the page counts of 120 comic books at a library. All 120 books form the population. The 12 randomly selected from the catalogue for counting pages form the sample.",
          "想了解图书馆里120本漫画书的页数。120本漫画书是总体，从书目中随机抽取并查看页数的12本是样本。"
        )
      },
      {
        title: tr("누구를 뽑는지가 결과에 영향을 줘요", "Who gets selected can affect the result", "抽到哪些人会影响结果"),
        body: tr(
          "표본틀을 모집단에 맞추고 그 목록에서 무작위로 뽑으면 특정 사람이 선택되는 쏠림을 줄일 수 있습니다. 반대로 쉽게 만날 수 있는 사람이나 스스로 참여한 사람만 조사하는 편의 표본은 한쪽 경험을 더 많이 담을 수 있습니다. 무작위 표본도 모집단을 매번 정확히 복사하지는 않습니다. 무작위 추출은 선택 편향을 줄이는 방법이지, 결과가 반드시 정확하다는 보장은 아닙니다.",
          "A frame that matches the population and a random draw from that list can reduce the tendency to select particular kinds of people. A convenience sample—people who are easy to reach or who volunteer—may overrepresent one experience. A random sample does not copy the population exactly every time. Random selection can reduce selection bias; it does not guarantee an exact result.",
          "让抽样框覆盖总体，并从名单中随机抽取，可以减少某些人更容易入选的倾向。只调查容易接触到的人或主动报名者这类便利样本，可能会过多反映某一种经历。随机样本每次也不会都与总体完全相同。随机抽样可以减少选择偏差，但不能保证结果完全准确。"
        ),
        example: tr(
          "학교 전체 학생의 등교 시간을 조사해 보세요. 버스 정류장에서 만난 학생만 물어보면 버스를 이용하지 않는 학생은 빠집니다. 전체 학생 명단에서 번호를 무작위로 뽑으면 다양한 등교 방법을 쓰는 학생이 선택될 수 있습니다.",
          "To study travel time for all students in a school, consider who would be missed if you only asked students at the bus stop. Randomly choosing numbers from the school roster lets students with different ways of travelling be selected.",
          "要调查全校学生的上学用时，想一想只在公交站提问会漏掉哪些学生。根据全校名单随机抽取号码，采用不同出行方式的学生都有机会被抽到。"
        )
      },
      {
        title: tr("표본 비율로 전체 수를 어림해요", "Use a sample proportion to estimate a total", "用样本比例估计总数"),
        body: tr(
          "무작위 표본에서 조건에 맞는 비율을 구한 뒤 모집단의 크기에 적용하면 전체 수를 어림할 수 있습니다. 표본 크기가 같아도 뽑힌 사람에 따라 비율과 추정값은 달라질 수 있습니다. 여러 표본의 가장 작은 값과 가장 큰 값은 관찰한 추정값일 뿐, 참값이 그 사이에 있다는 보장된 한계가 아닙니다.",
          "Find the fraction of a random sample that meets a condition, then apply that fraction to the population size to estimate a total. Even equal-size samples can produce different proportions and estimates. The smallest and largest estimates observed are just observed estimates—not guaranteed limits containing the true total.",
          "先求随机样本中符合条件的比例，再把这个比例用于总体人数，以估计总数。即使样本大小相同，抽到的人不同也会使比例和估计值不同。观察到的最小和最大估计值只是样本估计，并不是保证真实总数落在其中的界限。"
        ),
        example: tr(
          "400명 중 무작위로 뽑은 20명에서 7명이 조건에 맞으면, 7/20 × 400 = 140명으로 어림할 수 있습니다. 카드 6장 중 3장에 별을 그리고 섞으세요. 3장을 뽑아 별이 나온 비율로 별 카드 전체 수를 어림합니다. 뽑은 카드를 모두 돌려놓고 섞어 같은 방법으로 두 번 더 어림해 보세요.",
          "If 7 out of a random sample of 20 from 400 people meet a condition, estimate 7/20 × 400 = 140 people. Mark 3 of 6 cards with a star and shuffle. Draw 3 and use the fraction of stars to estimate the number of starred cards. Return all drawn cards, shuffle, and repeat twice. Compare the 3 estimates.",
          "从400人中随机抽取20人，若有7人符合条件，总人数可估计为7/20 × 400 = 140人。把6张卡片中的3张画上星，洗匀后抽3张。根据抽中星形卡片的比例估计星形卡片总数。每次放回抽出的卡片并重新洗匀，再做两次。比较三次估计。"
        )
      }
    ],
    strands: {
      "7.SP.A.1": tr(
        "표본을 사용해 모집단에 대해 추론하고, 모집단·표본·표본틀을 구분하며, 대표성 있는 표본의 중요성을 설명하기",
        "Use samples to draw inferences about populations; distinguish a population, sample, and sampling frame; and explain why representative samples matter",
        "用样本推断总体；区分总体、样本和抽样框；并说明具有代表性的样本为何重要"
      ),
      "7.SP.A.2": tr(
        "표본 자료의 비율로 모집단의 총수를 추정하고, 같은 크기의 표본에서 추정값이 달라질 수 있음을 설명하기",
        "Use a sample proportion to estimate a population total and explain why estimates can vary across samples of the same size",
        "用样本比例估计总体总数，并说明相同大小的不同样本为何会产生不同估计"
      )
    },
    practice: [
      {
        id: "g7spa-01", standard: "7.SP.A.1",
        prompt: tr(
          "현재 재학 중인 7학년 학생 360명의 생활 습관을 알아보려고 합니다. 재학생 명단에서 무작위로 뽑은 40명을 설문 대상으로 정했습니다. 모집단과 표본을 바르게 짝지은 것은 무엇입니까?",
          "A school wants to learn about the habits of its 360 currently enrolled Year 7 students. It randomly selects 40 names from the current roster to survey. Which choice correctly identifies the population and sample?",
          "学校想了解目前在读的360名七年级学生的生活习惯，并从在读名单中随机抽取40人进行调查。哪项正确区分了总体和样本？"
        ),
        choices: [
          tr("모집단은 설문에 답한 학생이고, 표본은 재학생 360명입니다.", "The population is the students who reply; the sample is all 360 enrolled students.", "总体是回复问卷的学生，样本是全部360名在读学生。"),
          tr("모집단은 무작위로 뽑힌 40명이고, 표본은 7학년 학생 전체입니다.", "The population is the 40 randomly selected students; the sample is all Year 7 students.", "总体是随机抽取的40人，样本是全部七年级学生。"),
          tr("모집단은 현재 재학 중인 7학년 360명이고, 표본은 명단에서 뽑힌 40명입니다.", "The population is all 360 currently enrolled Year 7 students; the sample is the 40 selected from the roster.", "总体是目前在读的360名七年级学生，样本是从名单中抽取的40人。"),
          tr("모집단은 명단에 없는 학생이고, 표본은 설문을 보낸 모든 사람입니다.", "The population is students not on the roster; the sample is everyone sent a survey.", "总体是不在名单上的学生，样本是所有收到问卷的人。")
        ],
        answer: 2,
        hint: tr("알고 싶은 대상 전체와 실제로 처음 뽑은 사람들을 각각 찾아보세요. 응답 여부는 표본을 정한 뒤의 일입니다.", "Identify the full group the school wants to learn about and the people initially selected. Replies happen after the sample is chosen.", "分别找出学校想了解的全部对象和最初抽中的人。是否回复是在确定样本之后发生的。"),
        solution: tr("모집단은 현재 재학 중인 7학년 360명 전체입니다. 재학생 명단에서 무작위로 뽑힌 40명이 표본입니다. 응답자 수가 달라도 처음 뽑힌 표본과 모집단의 정의는 바뀌지 않습니다.", "The population is all 360 currently enrolled Year 7 students. The 40 randomly selected from the roster are the sample. The number who reply does not change the definitions of the original sample or population.", "总体是目前在读的360名七年级学生全体；从名单中随机抽取的40人是样本。回复人数多少不会改变原样本和总体的定义。")
      },
      {
        id: "g7spa-02", standard: "7.SP.A.1",
        prompt: tr(
          "시에서 공원 이용을 알아보려 합니다. 조사 대상은 시의 모든 조사 대상 가구입니다. 이 가구들의 목록을 이용하는 방법 중 표본을 무작위로 뽑는 방법은 무엇입니까?",
          "A city wants to learn about park use among all eligible households. Which method uses the household list to select a random sample?",
          "市政府想了解所有符合条件的家庭使用公园的情况。以下哪种方法利用家庭名单随机抽样？"
        ),
        choices: [
          tr("공원 입구에서 만난 가구만 조사합니다.", "Survey only people encountered at the park entrance.", "只调查在公园入口遇到的人。"),
          tr("온라인 설문에 자원한 가구만 조사합니다.", "Survey only households that volunteer for an online survey.", "只调查自愿参加网上问卷的家庭。"),
          tr("특정 운동 동아리 회원의 가족만 조사합니다.", "Survey only families of members of one sports club.", "只调查某个运动社团成员的家庭。"),
          tr("모든 조사 대상 가구 목록에서 정해 둔 방식으로 가구를 무작위로 뽑습니다.", "Randomly select households from the list of all eligible households using a set random procedure.", "按预先设定的随机方法，从所有符合条件的家庭名单中抽取家庭。")
        ],
        answer: 3,
        hint: tr("누구나 대상 목록에 들어 있고, 목록에서 특정 사람을 골라내지 않는 절차인지 살펴보세요.", "Check whether everyone is on the frame and whether the procedure avoids choosing particular people by preference.", "检查名单是否包含所有调查对象，以及抽取过程是否避免按个人偏好挑选。"),
        solution: tr("모든 조사 대상 가구가 들어 있는 목록에서 무작위로 뽑으면 목록 안의 가구가 선택될 기회를 갖습니다. 공원 입구·자원자·동아리 표본은 특정 경험을 가진 가구에 치우칠 수 있습니다.", "Randomly drawing from a list containing all eligible households gives listed households a chance to be selected. A park-entrance, volunteer, or club sample can lean toward households with those particular experiences.", "从包含所有符合条件家庭的名单中随机抽取，名单中的家庭都有入选机会。在公园入口、志愿者或社团中抽样，可能偏向具有特定经历的家庭。")
      },
      {
        id: "g7spa-03", standard: "7.SP.A.1",
        prompt: tr(
          "7학년 학생 모두의 전형적인 평가 점수를 알고 싶습니다. 한 교사가 점수가 높은 학생 몇 명만 편리하게 골라 답을 물었습니다. 이 표본이 주장을 잘 나타내지 못하는 가장 중요한 이유는 무엇입니까?",
          "A teacher wants to learn the typical assessment score of all Year 7 students, but conveniently asks only a few high scorers. Why is this sample a poor basis for the claim?",
          "教师想了解全体七年级学生的典型测评成绩，却只方便地询问了几名高分学生。为什么这个样本不适合支持该结论？"
        ),
        choices: [
          tr("높은 점수 학생만 골라 전형적인 점수보다 높게 나타날 가능성이 큽니다.", "Selecting only high scorers is likely to make the result higher than a typical score.", "只选高分学生，结果很可能高于典型成绩。"),
          tr("점수는 숫자이므로 표본으로 조사할 수 없습니다.", "Scores are numbers, so they cannot be studied with a sample.", "成绩是数字，因此不能用样本调查。"),
          tr("학생이 몇 명이든 표본 점수는 항상 모집단 점수와 같습니다.", "No matter how many students are sampled, the sample score always equals the population score.", "无论抽取多少学生，样本成绩都总是等于总体成绩。"),
          tr("고득점 학생은 모집단이 아니므로 조사할 수 없습니다.", "High-scoring students are not a population and cannot be surveyed.", "高分学生不是总体，因此不能调查。")
        ],
        answer: 0,
        hint: tr("뽑는 기준이 점수와 직접 연결되어 있습니다. 그 기준 때문에 어떤 학생들이 빠졌는지 생각하세요.", "The selection rule is directly connected to scores. Consider which students the rule leaves out.", "抽取规则直接与成绩有关。想一想这个规则会漏掉哪些学生。"),
        solution: tr("높은 점수만 편리하게 골랐으므로 낮은 점수나 중간 점수의 학생이 빠졌습니다. 이런 편의 표본은 점수를 높게 보이게 할 수 있어 전체의 전형적인 점수를 잘 나타내지 못합니다.", "Conveniently choosing only high scorers leaves out students with lower and middle scores. This convenience sample can make scores look higher and does not represent a typical score for the full grade well.", "只方便地选择高分学生，会漏掉中等和较低分的学生。这种便利样本可能使成绩看起来偏高，不能很好代表全年级的典型成绩。")
      },
      {
        id: "g7spa-04", standard: "7.SP.A.1",
        prompt: tr(
          "학교 동아리에서만 차례대로 학생을 뽑으면 동아리에 들지 않은 7학년 학생은 빠질 수 있습니다. 학년 전체의 독서 습관을 알아보려 할 때, 표본을 대표성 있게 뽑는 방법과 그 의미를 바르게 설명한 것은 무엇입니까?",
          "Selecting students in order only from school clubs can leave out Year 7 students who are not club members. Which method and interpretation best support a representative sample of the whole grade's reading habits?",
          "若只按顺序从学校社团中选学生，可能漏掉没有参加社团的七年级学生。要了解全年级的阅读习惯，哪种抽样方法及其解释最恰当？"
        ),
        choices: [
          tr("동아리마다 한 명씩 고르면 학년 전체의 비율과 반드시 같아집니다.", "Choosing one student from each club guarantees the same proportions as the whole grade.", "每个社团选一人，就能保证比例与全年级完全相同。"),
          tr("7학년 전체 명단에 번호를 붙여 무작위로 뽑으면 선택 편향을 줄일 수 있지만, 비율이 정확히 같다고 보장되지는 않습니다.", "Number the full Year 7 roster and select randomly; this can reduce selection bias, but it does not guarantee exact proportions.", "给全年级名单编号并随机抽取，可以减少选择偏差，但不能保证比例完全相同。"),
          tr("독서 동아리 회원만 뽑으면 독서 습관이 가장 잘 대표됩니다.", "Selecting only reading-club members best represents reading habits.", "只抽取阅读社团成员最能代表阅读习惯。"),
          tr("전체 명단에서 편한 학생을 고르면 무작위 표본과 같은 결과를 보장합니다.", "Choosing convenient students from the full roster guarantees the same result as a random sample.", "从全年级名单中挑方便联系的学生，就能保证与随机样本结果相同。")
        ],
        answer: 1,
        hint: tr("모집단 전체가 표본틀에 들어 있는지, 선택 방식이 임의 선택인지, 무작위 표본이 보장하는 범위가 무엇인지 살펴보세요.", "Check whether the frame includes the whole population, whether selection is random, and what random sampling can actually guarantee.", "检查抽样框是否包含整个总体、抽取是否随机，以及随机抽样实际上能保证什么。"),
        solution: tr("전체 7학년 명단에서 무작위로 뽑으면 동아리 회원만 고르는 데서 생기는 선택 편향을 줄일 수 있습니다. 그래도 무작위 표본의 독서 비율이 모집단 비율과 정확히 같다고 보장할 수는 없습니다.", "A random draw from the full Year 7 roster can reduce the selection bias of choosing only club members. It still cannot guarantee that the sample's reading proportion exactly matches the population proportion.", "从全年级名单中随机抽取，可以减少只选社团成员造成的选择偏差。但仍不能保证样本阅读比例与总体比例完全相同。")
      },
      {
        id: "g7spa-05", standard: "7.SP.A.2",
        prompt: tr(
          "학생 300명 중 30명을 무작위로 뽑았더니 11명이 학교 축제에 참여할 계획이라고 답했습니다. 이 표본 비율로 전체 학생 수를 추정하면 몇 명입니까?",
          "A random sample of 30 from 300 students includes 11 who plan to attend the school festival. What total does the sample proportion estimate?",
          "从300名学生中随机抽取30人，其中11人计划参加学校节日活动。按样本比例估计，全体学生中约有多少人计划参加？"
        ),
        choices: [
          tr("30명", "30 students", "30人"),
          tr("90명", "90 students", "90人"),
          tr("110명", "110 students", "110人"),
          tr("300명", "300 students", "300人")
        ],
        answer: 2,
        hint: tr("표본에서 참여 계획이 있는 비율 11/30을 구한 뒤 300에 적용하세요.", "Find the sample proportion 11/30, then apply it to 300.", "先求样本比例11/30，再把它用于300人。"),
        solution: tr("표본 비율은 11/30입니다. 11/30 × 300 = 110이므로 참여할 계획인 학생은 약 110명으로 추정합니다. 표본을 이용한 추정값이지 확인된 실제 인원은 아닙니다.", "The sample proportion is 11/30. Since 11/30 × 300 = 110, the estimated number planning to attend is about 110. This is an estimate from a sample, not a confirmed count.", "样本比例为11/30。因为11/30 × 300 = 110，所以估计约有110名学生计划参加。这是样本估计值，不是已确认的实际人数。")
      },
      {
        id: "g7spa-06", standard: "7.SP.A.2",
        prompt: tr(
          "도서관 회원 240명 중 40명을 무작위로 뽑았더니 15명이 매주 책을 빌린다고 답했습니다. 이 비율로 전체 회원 수를 추정한 값은 무엇입니까?",
          "A random sample of 40 from 240 library members includes 15 who borrow a book every week. What total is estimated using this proportion?",
          "从240名图书馆会员中随机抽取40人，其中15人每周借书。按这个比例估计，全体会员中约有多少人每周借书？"
        ),
        choices: [
          tr("90명", "90 members", "90人"),
          tr("15명", "15 members", "15人"),
          tr("60명", "60 members", "60人"),
          tr("240명", "240 members", "240人")
        ],
        answer: 0,
        hint: tr("15/40은 전체 240명 가운데 해당하는 비율의 표본 추정치입니다. 표본의 수 15를 그대로 답하지 마세요.", "Treat 15/40 as the estimated proportion for all 240 members; do not report the sample count 15 as the total estimate.", "把15/40看作对全部240名会员所占比例的估计；不要把样本人数15直接当作总体估计。"),
        solution: tr("표본 비율은 15/40입니다. 15/40 × 240 = 90이므로 매주 책을 빌리는 회원은 약 90명으로 추정합니다.", "The sample proportion is 15/40. Then 15/40 × 240 = 90, so about 90 members are estimated to borrow a book every week.", "样本比例为15/40。计算15/40 × 240 = 90，因此估计约有90名会员每周借书。")
      },
      {
        id: "g7spa-07", standard: "7.SP.A.2",
        prompt: tr(
          "표의 세 표본은 모두 7학년 학생 300명 가운데서 무작위로 뽑은 30명입니다. 표본마다 같은 조건에 해당한 학생 수가 달랐습니다. 세 표본 비율로 구한 모집단 추정값 중 가장 작은 값과 가장 큰 값의 차이는 얼마입니까?",
          "Each row shows a random sample of 30 from the same population of 300 Year 7 students. The counts meeting the same condition differ. What is the difference between the smallest and largest population estimates from these sample proportions?",
          "表中三组样本都从同一个300人的七年级总体中随机抽取，每组30人。符合相同条件的人数有所不同。按样本比例得到的总体估计中，最大值与最小值相差多少？"
        ),
        choices: [
          tr("20명", "20 students", "20人"),
          tr("30명", "30 students", "30人"),
          tr("50명", "50 students", "50人"),
          tr("40명", "40 students", "40人")
        ],
        answer: 3,
        hint: tr("각 표본 크기는 같습니다. 각 표본 비율을 300명에 적용해 세 추정값을 구한 다음, 가장 큰 값에서 가장 작은 값을 빼세요.", "The samples have equal size. Apply each sample proportion to 300, then subtract the smallest estimate from the largest.", "三个样本大小相同。把每个样本比例用于300人，再用最大估计值减去最小估计值。"),
        solution: tr("표본 비율로 얻는 추정값은 각각 11/30 × 300 = 110명, 13/30 × 300 = 130명, 15/30 × 300 = 150명입니다. 차이는 150 − 110 = 40명입니다. 이는 관찰된 세 추정값의 차이이지 참값의 보장된 범위가 아닙니다.", "The estimates are 11/30 × 300 = 110, 13/30 × 300 = 130, and 15/30 × 300 = 150 students. Their difference is 150 − 110 = 40. This is the span of the three observed estimates, not a guaranteed range for the true total.", "三个点估计分别为11/30 × 300 = 110人、13/30 × 300 = 130人、15/30 × 300 = 150人。差为150 − 110 = 40人。这只是三个已观察估计值的跨度，并不是对真实总数的保证范围。"),
        visual: "estimate"
      },
      {
        id: "g7spa-08", standard: "7.SP.A.2",
        prompt: tr(
          "표는 모집단 100명에서 각각 무작위로 뽑은 같은 크기 20명 표본 세 개를 나타냅니다. 표본 비율로 추정한 값과 그 차이를 설명한 문장으로 가장 알맞은 것은 무엇입니까?",
          "The table shows three equal-size random samples of 20 from a population of 100. Which statement best gives the estimates from the sample proportions and explains their differences?",
          "表中是从100人的总体中分别随机抽取的三个等大的20人样本。哪项最恰当地给出样本比例估计值并解释它们的差异？"
        ),
        choices: [
          tr("세 표본의 결과가 다르므로 무작위 추출이 아니었습니다.", "Because the three sample results differ, the selections were not random.", "三个样本结果不同，因此抽样不是随机的。"),
          tr("추정값은 각각 40명, 50명, 60명이며, 표본마다 달라질 수 있습니다. 이 값들만으로 실제 총수가 40명에서 60명 사이라고 보장할 수는 없습니다.", "The estimates are 40, 50, and 60 people; estimates can vary by sample. These values alone do not guarantee that the true total is between 40 and 60.", "估计值分别为40人、50人和60人，不同样本的估计可能不同。仅凭这些数值不能保证真实总数在40至60人之间。"),
          tr("세 표본의 추정값은 모두 50명이어야 합니다. 표본 크기가 같으면 결과도 같기 때문입니다.", "All three estimates must be 50 because equal sample sizes always give equal results.", "三个估计值都必须是50，因为样本大小相同就一定得到相同结果。"),
          tr("실제 총수는 반드시 40명과 60명 사이에 있습니다.", "The true total must be between 40 and 60 people.", "真实总数必定在40人到60人之间。")
        ],
        answer: 1,
        hint: tr("각 표본의 해당 비율을 100명에 적용하세요. 표본 크기가 같아도 표본 구성은 달라질 수 있습니다.", "Apply each sample's proportion to 100. Equal sample sizes can still contain different people.", "把每个样本的比例用于100人。样本大小相同，抽到的人仍可能不同。"),
        solution: tr("세 추정값은 8/20 × 100 = 40명, 10/20 × 100 = 50명, 12/20 × 100 = 60명입니다. 무작위 표본에서도 결과가 달라질 수 있습니다. 40명과 60명은 관찰된 추정값의 양끝일 뿐, 실제 총수를 가두는 보장된 한계가 아닙니다.", "The estimates are 8/20 × 100 = 40, 10/20 × 100 = 50, and 12/20 × 100 = 60 people. Random samples can still differ. Forty and sixty are the endpoints of these observed estimates, not guaranteed limits for the true total.", "三个估计值为8/20 × 100 = 40人、10/20 × 100 = 50人、12/20 × 100 = 60人。随机样本的结果仍可能不同。40和60只是已观察估计值的两端，并不是限制真实总数的保证界限。"),
        visual: "variation"
      }
    ],
    recheck: [
      {
        id: "g7spa-r01", standard: "7.SP.A.1",
        prompt: tr(
          "한 중학교에는 현재 재학 중인 7학년 학생이 420명 있습니다. 교무실이 재학생 명단에서 무작위로 뽑은 35명에게 급식 만족도를 물었습니다. 이 상황에서 표본은 무엇입니까?",
          "A middle school currently has 420 enrolled Year 7 students. The office randomly selects 35 names from the current roster and asks about lunch satisfaction. What is the sample?",
          "一所中学目前有420名在读七年级学生。办公室从在读名单中随机抽取35人，询问他们对午餐的满意度。这个情境中的样本是什么？"
        ),
        choices: [
          tr("현재 재학 중인 7학년 학생 420명 전체", "All 420 currently enrolled Year 7 students", "目前在读的420名七年级学生全体"),
          tr("급식에 만족한다고 답한 학생만", "Only students who say they are satisfied with lunch", "只有回答满意午餐的学生"),
          tr("현재 재학 중인 학생 명단", "The current roster of enrolled students", "目前在读学生名单"),
          tr("명단에서 무작위로 뽑힌 35명", "The 35 students randomly selected from the roster", "从名单中随机抽取的35名学生")
        ],
        answer: 3,
        hint: tr("모집단은 이 학교에서 알고 싶은 전체 대상입니다. 표본은 실제로 조사 대상으로 선택된 일부입니다.", "The population is the full group the school wants to learn about. The sample is the part selected for the study.", "总体是学校想了解的全部对象，样本是被选来调查的一部分。"),
        solution: tr("명단에서 무작위로 선택된 35명이 표본입니다. 420명 전체는 모집단이고, 만족한다고 답한 학생은 응답 내용에 따른 부분집합이지 표본의 정의가 아닙니다.", "The 35 randomly selected students are the sample. All 420 are the population; students who report satisfaction are a response-based subset, not the definition of the sample.", "随机抽取的35名学生是样本。420人全体是总体；回答满意的学生只是按回答划分的子集，不是样本的定义。")
      },
      {
        id: "g7spa-r02", standard: "7.SP.A.1",
        prompt: tr(
          "시에서 모든 주민에게 공동 정원의 이용 경험을 묻고 싶습니다. 주민 명단이 조사 대상 전체를 빠짐없이 담고 있습니다. 어떤 방법이 무작위 표본을 만드는 가장 좋은 방법입니까?",
          "A city wants to ask all residents about their experience using a community garden. Its resident list includes everyone in the target group. Which method is the best way to form a random sample?",
          "市政府想了解所有居民使用社区花园的经历，居民名单完整覆盖调查对象。哪种方法最适合形成随机样本？"
        ),
        choices: [
          tr("도서관을 방문한 주민 가운데 조사에 답하고 싶은 사람을 받습니다.", "Accept anyone who wants to answer among residents visiting the library.", "在图书馆到访居民中接受愿意回答的人。"),
          tr("주민 명단에서 난수로 정한 번호의 주민을 선택해 조사합니다.", "Use randomly generated numbers to select residents from the full resident list.", "用随机生成的号码从完整居民名单中选取居民进行调查。"),
          tr("공동 정원 입구에서 만난 주민만 조사합니다.", "Survey only residents met at the community-garden entrance.", "只调查在社区花园入口遇到的居民。"),
          tr("정원 가꾸기 모임 회원만 조사합니다.", "Survey only members of a gardening group.", "只调查园艺小组成员。")
        ],
        answer: 1,
        hint: tr("조사하려는 주민 전체가 표본틀에 있고, 선택은 사람의 장소나 자원 여부에 달려 있지 않아야 합니다.", "The frame should include all residents of interest, and selection should not depend on where they go or whether they volunteer.", "抽样框应包含所有目标居民，选择不应取决于他们去了哪里或是否自愿报名。"),
        solution: tr("완전한 주민 명단에서 난수로 번호를 정해 뽑으면 주민을 무작위로 선택할 수 있습니다. 도서관 방문자·정원 입구 방문자·정원 모임 회원만 조사하면 특정 경험을 가진 사람에게 치우칠 수 있습니다.", "Randomly generated roster numbers select residents at random from the complete frame. Surveying only library visitors, garden visitors, or gardening-group members can lean toward people with those experiences.", "从完整居民名单中用随机号码抽取，可以随机选择居民。只调查图书馆访客、花园访客或园艺小组成员，可能偏向具有这些经历的人。")
      },
      {
        id: "g7spa-r03", standard: "7.SP.A.2",
        prompt: tr(
          "학생 225명 중 45명을 무작위로 뽑았더니 18명이 방과 후 도서관을 이용한다고 답했습니다. 이 표본 비율을 이용한 전체 학생 수의 추정값은 무엇입니까?",
          "A random sample of 45 from 225 students includes 18 who use the library after school. What total is estimated using this sample proportion?",
          "从225名学生中随机抽取45人，其中18人放学后使用图书馆。按这个样本比例估计，全体学生中约有多少人使用图书馆？"
        ),
        choices: [
          tr("90명", "90 students", "90人"),
          tr("45명", "45 students", "45人"),
          tr("18명", "18 students", "18人"),
          tr("225명", "225 students", "225人")
        ],
        answer: 0,
        hint: tr("표본 비율 18/45를 전체 225명에 적용하세요.", "Apply the sample proportion 18/45 to all 225 students.", "把样本比例18/45用于全部225名学生。"),
        solution: tr("18/45 = 2/5이므로 추정값은 2/5 × 225 = 90명입니다. 이는 표본 비율에 따른 추정입니다.", "Since 18/45 = 2/5, the estimate is 2/5 × 225 = 90 students. This is an estimate based on the sample proportion.", "因为18/45 = 2/5，估计值为2/5 × 225 = 90人。这是根据样本比例得到的估计。")
      },
      {
        id: "g7spa-r04", standard: "7.SP.A.2",
        prompt: tr(
          "표는 같은 200명 모집단에서 무작위로 뽑은 크기 20의 표본 세 개를 보여 줍니다. 각 표본의 비율로 모집단 수를 추정하고, 가장 큰 추정값과 가장 작은 추정값의 차이를 설명한 문장으로 맞는 것은 무엇입니까?",
          "The table shows three random samples of 20 from the same population of 200. Which statement correctly gives the population estimates from the sample proportions, their span, and what that span means?",
          "表中是从同一个200人的总体中随机抽取的三个20人样本。哪项正确给出按样本比例得到的总体估计值、它们的跨度以及跨度的含义？"
        ),
        choices: [
          tr("추정값은 70명, 90명, 120명이고 차이는 50명입니다. 따라서 실제 총수는 반드시 70명과 120명 사이입니다.", "The estimates are 70, 90, and 120, with a span of 50; therefore, the true total must be between 70 and 120.", "估计值为70人、90人和120人，跨度为50人；因此真实总数必定在70至120人之间。"),
          tr("세 표본 크기가 같으므로 세 추정값은 모두 90명이어야 합니다.", "Because the samples are the same size, all three estimates must be 90.", "因为三个样本大小相同，所以三个估计值都必须是90人。"),
          tr("추정값은 각각 70명, 90명, 120명이고 차이는 50명입니다. 이 차이는 표본 추정값의 관찰된 차이이지 참값의 보장된 한계가 아닙니다.", "The estimates are 70, 90, and 120, with a span of 50. This is the observed difference among sample estimates, not a guaranteed limit for the true total.", "估计值分别为70人、90人和120人，跨度为50人。这是样本估计值之间观察到的差异，并不是对真实总数的保证界限。"),
          tr("가장 큰 표본 비율만 사용하면 추정값은 120명이고, 무작위 표본에서는 차이가 생기지 않습니다.", "Using only the largest sample proportion gives 120, and random samples cannot differ.", "只使用最大的样本比例会得到120人，而且随机样本之间不会有差异。")
        ],
        answer: 2,
        hint: tr("각 비율을 200명에 적용한 뒤 차이를 구하세요. 마지막으로 관찰된 추정값의 범위가 참값을 보장하는지 구분하세요.", "Apply each proportion to 200 and find the span. Then distinguish the observed range of estimates from a guarantee about the true total.", "先把每个比例用于200人并求跨度，再区分观察到的估计范围与对真实总数的保证。"),
        solution: tr("표본 비율은 7/20, 9/20, 12/20입니다. 추정값은 각각 70명, 90명, 120명이고 차이는 120 − 70 = 50명입니다. 표본마다 추정이 달라질 수 있으며, 이 세 값의 최솟값과 최댓값은 참값을 포함한다고 보장되지 않습니다.", "The sample proportions are 7/20, 9/20, and 12/20, giving estimates of 70, 90, and 120 people. Their span is 120 − 70 = 50. Estimates can vary across samples, and these observed minimum and maximum values are not guaranteed to contain the true total.", "样本比例为7/20、9/20和12/20，对应估计值为70人、90人和120人，跨度为120 − 70 = 50人。不同样本的估计可能不同，这些观察到的最小值和最大值并不保证包含真实总数。"),
        visual: "recheck"
      }
    ],
    teacherObservation: tr(
      "학생이 조사 대상 전체(모집단), 실제 선택된 사람들(표본), 그 사람들을 고른 목록(표본틀)을 구분하는지 관찰하세요. 현재 재학생 명단처럼 대상 전체에 맞는 표본틀인지 묻고, 자원자·장소 편의 표본과 무작위 추출의 차이를 설명하게 합니다. 무작위 추출은 선택 편향을 줄일 수 있지만 대표성을 보장하지 않는다는 점을 확인하세요. 추정에서는 표본의 해당 비율을 전체 수에 적용하는지, 표본 수를 추정 총수와 혼동하지 않는지 살펴봅니다. 동등한 크기의 표본 세 개를 비교할 때는 추정값이 달라질 수 있음을 말하게 하고, 관찰된 최솟값과 최댓값을 참값의 보장된 한계라고 부르지 않게 합니다. 짧은 체험으로 A~F 카드 6장을 섞어 3장씩 뽑고, 매번 뽑은 카드를 모두 돌려놓아 다시 섞은 뒤 세 번 기록하게 하세요. 각 추출에서 세 장이라는 표본 크기는 같지만 결과는 달라질 수 있습니다.",
      "Observe whether learners distinguish the full target group (population), the people actually selected (sample), and the list used to select them (sampling frame). Ask whether a frame such as the current enrollment roster covers the target group, and have learners compare volunteer or location-based convenience samples with random selection. Check that they understand random selection can reduce selection bias but cannot guarantee representativeness. For estimation, look for applying the sample's proportion to the population total and for distinguishing a sample count from an estimated total. When comparing three equal-size samples, ask learners to explain why estimates can differ; do not let them describe the observed minimum and maximum as guaranteed limits for the true value. For a short hands-on activity, shuffle six cards labeled A–F, draw three, and record them. Return all three cards and reshuffle before each of three draws. The sample size stays three, though the results can differ.",
      "观察学生能否区分调查对象全体（总体）、实际抽取的人（样本）和用于抽取的名单（抽样框）。询问当前在读名单是否覆盖全部调查对象，并让学生比较志愿者或地点便利样本与随机抽样。确认他们理解随机抽样可以减少选择偏差，但不能保证样本具有代表性。估计时，观察学生是否把样本比例用于总体人数，并区分样本人数与估计总数。比较三个等大样本时，让学生说明估计值为何会不同；不要把观察到的最小值和最大值说成真实值的保证界限。可以做一个简短动手活动：把写有A到F的6张卡片洗匀，抽3张并记录；每次抽取后把3张卡片全部放回，再洗匀，连续抽三次。样本大小始终是3，但结果可能不同。"
    ),
    reflection: tr(
      "내 표본이 누구를 나타내는지, 추정값이 왜 달라질 수 있는지 설명하기",
      "Explain whom my sample represents and why estimates can vary",
      "说明我的样本代表谁，以及估计值为何可能变化"
    ),
    reflectionPrompt: tr(
      "학교에서 알고 싶은 질문 하나를 정하세요. 모집단, 표본틀, 무작위 표본을 각각 적고, 편의 표본을 쓰면 누가 빠지거나 더 많이 포함될 수 있는지 설명하세요. 표본 비율로 전체 수를 추정하는 짧은 예를 만든 뒤, 다른 같은 크기 표본에서 결과가 달라질 수 있는 이유와 그 추정값이 보장하지 않는 것을 글이나 그림으로 설명하세요.",
      "Choose one question a school might investigate. Name the population, sampling frame, and random sample; explain who might be missed or overrepresented by a convenience sample. Create a short estimate using a sample proportion, then explain in writing or a drawing why another equal-size sample could give a different result and what the estimate does not guarantee.",
      "选择一个学校想调查的问题，分别写出总体、抽样框和随机样本；说明使用便利样本时哪些人可能被遗漏或过多纳入。用样本比例编写一个简短的总体估计例子，再用文字或图示说明另一个等大样本为何可能得到不同结果，以及这个估计不能保证什么。"
    ),
    reflectionPromptLabel: tr("돌아보기", "Reflect", "回顾思考"),
    renderVisual: renderTable
  };

  return makeUnit(config);
});
