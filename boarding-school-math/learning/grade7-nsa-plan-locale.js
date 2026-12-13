(function () {
  "use strict";

  const studyTopics = window.GFIELDGrade7NSAStudyTopics;

  const copy = {
    ko: {
      skip: "본문으로 바로가기",
      nav: "주요 탐색",
      plan: "나의 학습 계획",
      roadmap: "학년별 성장 지도",
      assess: "학교 평가 입력",
      diagnostic: "진단",
      concept: "개념 교재",
      sasmo: "경시",
      audience: "학생용 또는 강사용 화면",
      student: "학생용",
      teacher: "강사용",
      studentHero: ["7.NS.A 학습 계획을", "세워 보세요."],
      teacherHero: ["7.NS.A 수업 자료를", "준비하세요."],
      studentIntro:
        "학습 주제와 가능한 시간을 직접 골라 공개 워크북으로 공부해요.",
      teacherIntro:
        "학습 주제와 수업 시간을 정해 주세요. 주제별 학생 자료와 교사용 안내를 볼 수 있어요.",
      setup: "01 · 학습 주제와 시간",
      studentSetup: "무엇을, 얼마나 공부할까요?",
      teacherSetup: "수업에 무엇을 준비할까요?",
      setupHelp:
        "학습 주제를 고르고 목표일과 학습 시간을 정해요. 진단 결과나 학교 성적은 입력하지 않아요.",
      goal: "학습 과정",
      date: "목표일",
      days: "주당 학습일",
      minutes: "하루 학습 시간",
      studentSubmit: "학습 계획 보기",
      teacherSubmit: "수업 자료 보기",
      state: "단원 학습 계획 · 진단 검수 중",
      summary: "나의 학습 계획",
      remaining: "남은 기간",
      studyDays: "학습일",
      available: "사용 가능 시간",
      noticeTitle: "개인 진단은 검수 중이라 잠겨 있어요.",
      noticeCopy:
        "7.NS.A 개인 진단과 결과 기반 수준 비교는 검수 중입니다. 성적·등급·경시 수준은 추정하지 않습니다.",
      roadmap: "7.NS.A 공개 학습",
      roadmapCopy:
        "직접 고른 학습 주제와 시간으로 계획을 세워요. 개인 진단과 결과 기반 수준 비교는 잠겨 있어요.",
      today: "03 · 오늘의 학습",
      todayTitle: "오늘의 학습 계획",
      todayNote:
        "풀이가 왜 맞는지 말로 설명하고, 이해가 분명해질 때까지 살펴봐요.",
      total: "오늘",
      loopLabel: "04 · 학습 순서",
      loopTitle: "개념을 익히고 이유를 설명해요.",
      loopSteps: [
        ["주제 선택", "직접 고른 7.NS.A 주제"],
        ["개념 살펴보기", "모델과 예제로 뜻 이해하기"],
        ["함께 풀기", "풀이 과정을 설명하기"],
        ["개인 진단", "개인 진단은 검수 중"],
        ["다시 확인", "배운 내용을 다시 풀어 보기"],
      ],
      teacherHead: "교사용 자료",
      teacherTitle: "선택한 주제의 수업 자료",
      teacherHelp:
        "주제별로 필터링된 공개 자료예요. 개인 진단이나 학생 기록은 포함되지 않아요.",
      preview: "공개 미리보기",
      teacherState: "7.NS.A · 선택한 주제의 자료",
      teacherNote: "개인 계정이나 학생 기록을 사용하지 않는 공개 자료입니다.",
      teacherCatalog: "교사용 문제은행 열기",
      conceptCard: "학생용 개념",
      conceptOpen: "개념 설명 열기",
      guide: "교사용 지도서",
      guideCopy: "선택한 기준의 정답·풀이·관찰 안내",
      guideOpen: "7.NS.A 교사용 지도서 열기",
      workbook: "학생용 워크북",
      workbookCopy: "선택한 기준의 연습 문항",
      workbookOpen: "7.NS.A 학생용 워크북 열기",
      recheck: "재확인 워크북",
      recheckCopy: "선택한 기준의 일부 재확인 문항 · 전체 단원 아님",
      recheckOpen: "재확인 자료 열기",
      mock: "공개 모의고사 보기",
      footer: "G·MAP · 7.NS.A 학습 계획",
      footerMap: "전체 과정 지도",
      footerCatalog: "교사용 문제은행",
      review: "지난 학습 다시 보기",
      conceptTitle: "개념 살펴보기",
      contextTitle: "문장제 연습",
      guided: "함께 풀기",
      independent: "혼자 풀기",
      check: "마무리 확인",
      recall: "지난 학습에서 기억할 점 한 가지",
      conceptDetail: "개념과 예제를 살펴봐요.",
      contextDetail:
        "상황을 식으로 나타내고 연산 순서를 해석하는 문장제 연습으로 연결해요.",
      guidedDetail: "대표 유형을 풀이 이유와 함께 풀어요.",
      independentDetail: "선택한 주제를 직접 적용해요.",
      checkDetail: "오늘 익힌 내용을 다시 확인해요.",
    },
    en: {
      skip: "Skip to main content",
      nav: "Main navigation",
      plan: "Learning plan",
      roadmap: "Grade roadmap",
      assess: "School results",
      diagnostic: "Diagnostic",
      concept: "Concept lessons",
      sasmo: "Math contests",
      audience: "Student or teacher view",
      student: "Student",
      teacher: "Teacher",
      studentHero: ["Plan your Grade 7", "7.NS.A learning."],
      teacherHero: ["Prepare Grade 7", "7.NS.A resources."],
      studentIntro:
        "Choose a topic and available study time, then learn with the public workbook.",
      teacherIntro:
        "Choose a topic and class schedule. Open topic-filtered student and teacher materials.",
      setup: "01 · Topic and schedule",
      studentSetup: "What will you study, and for how long?",
      teacherSetup: "What will you teach today?",
      setupHelp:
        "Choose a topic, target date, and study schedule. No diagnostic result or school grade is entered.",
      goal: "Learning program",
      date: "Target date",
      days: "Study days per week",
      minutes: "Minutes per day",
      studentSubmit: "View learning plan",
      teacherSubmit: "Open teaching materials",
      state: "Public learning plan · private diagnostic locked",
      summary: "My learning plan",
      remaining: "Days remaining",
      studyDays: "Study days",
      available: "Available time",
      noticeTitle: "The private diagnostic is not available yet.",
      noticeCopy:
        "The private diagnostic and result-based level comparison are under review. This plan does not estimate grades, ranks, or contest level.",
      roadmap: "Public 7.NS.A learning",
      roadmapCopy:
        "Plan with a topic and schedule you choose. Private diagnosis and result-based level comparisons remain locked.",
      today: "03 · Today’s learning",
      todayTitle: "Today’s study plan",
      todayNote:
        "Explain why each solution works, and take time to make the reasoning clear.",
      total: "Today",
      loop: "04 · Study sequence",
      loopTitle: "Learn the ideas and explain why they work.",
      loopSteps: [
        ["Choose a topic", "A 7.NS.A topic you select"],
        ["Review concepts", "Understand models and examples"],
        ["Solve with guidance", "Explain each step"],
        ["Practice independently", "Apply ideas in the public workbook"],
        ["Check again", "Revisit what you learned"],
      ],
      teacherHead: "Teacher resources",
      teacherTitle: "Materials for the selected topic",
      teacherHelp:
        "Public materials filtered by topic. No private diagnostic or student record is included.",
      preview: "Public preview",
      teacherState: "Materials for the selected topic",
      teacherNote: "Public resources; no student account or record is used.",
      teacherCatalog: "Open teacher item bank",
      conceptCard: "Student concepts",
      conceptOpen: "Open concept lesson",
      guide: "Teacher guide",
      guideCopy: "Answers, solutions, and teaching notes for this standard",
      guideOpen: "Open teacher guide",
      workbook: "Student workbook",
      workbookCopy: "Practice items for this standard",
      workbookOpen: "Open student workbook",
      recheck: "Recheck workbook",
      recheckCopy: "Some recheck items for this standard · not the full unit",
      recheckOpen: "Open recheck materials",
      mock: "Open public Grade 7 mock exam",
      footer: "G·MAP · Grade 7 7.NS.A learning plan",
      footerMap: "Program map",
      footerCatalog: "Teacher item bank",
      review: "Review previous learning",
      conceptTitle: "Review concepts",
      contextTitle: "Context practice",
      guided: "Guided practice",
      independent: "Independent practice",
      check: "Quick check",
      recall: "Recall one idea from your last study session.",
      conceptDetail: "Review the concept and examples.",
      contextDetail:
        "Use worked context practice to model a situation and interpret operation order.",
      guidedDetail: "Solve representative items and explain each step.",
      independentDetail: "Apply the selected topic on your own.",
      checkDetail: "Check one idea from today.",
    },
    "zh-Hans": {
      skip: "跳至正文",
      nav: "主要导航",
      plan: "学习计划",
      roadmap: "年级学习路线",
      assess: "学校成绩",
      diagnostic: "诊断",
      concept: "概念课程",
      sasmo: "数学竞赛",
      audience: "学生或教师页面",
      student: "学生版",
      teacher: "教师版",
      studentHero: ["制定七年级", "7.NS.A 学习计划。"],
      teacherHero: ["准备七年级", "7.NS.A 教学资料。"],
      studentIntro: "选择学习主题和可用时间，使用公开练习册学习。",
      teacherIntro: "选择学习主题和授课时间，查看按主题筛选的学生与教师资料。",
      setup: "01 · 学习主题与时间",
      studentSetup: "学习什么，安排多久？",
      teacherSetup: "今天要教什么？",
      setupHelp: "选择主题、目标日期和学习时间。不输入诊断结果或学校成绩。",
      goal: "学习课程",
      date: "目标日期",
      days: "每周学习天数",
      minutes: "每天学习时间",
      studentSubmit: "查看学习计划",
      teacherSubmit: "查看教学资料",
      state: "公开学习计划 · 私人诊断已锁定",
      summary: "我的学习计划",
      remaining: "剩余天数",
      studyDays: "学习天数",
      available: "可用时间",
      noticeTitle: "私人诊断暂未开放。",
      noticeCopy:
        "私人诊断和基于结果的水平比较仍在审核中。本计划不推测成绩、等级或竞赛水平。",
      roadmap: "7.NS.A 公开学习",
      roadmapCopy:
        "根据自行选择的主题和时间制定计划。私人诊断和基于结果的水平比较仍处于锁定状态。",
      today: "03 · 今日学习",
      todayTitle: "今日学习安排",
      todayNote: "说明解题方法为什么成立，并花时间把理由讲清楚。",
      total: "今天",
      loop: "04 · 学习顺序",
      loopTitle: "理解概念并说明理由。",
      loopSteps: [
        ["选择主题", "自行选择 7.NS.A 主题"],
        ["学习概念", "理解模型和例题"],
        ["引导练习", "说明解题步骤"],
        ["独立练习", "在公开练习册中应用"],
        ["再次检查", "重做已学内容"],
      ],
      teacherHead: "教师资料",
      teacherTitle: "所选主题的教学资料",
      teacherHelp: "按主题筛选的公开资料，不含私人诊断或学生记录。",
      preview: "公开预览",
      teacherState: "所选主题的资料",
      teacherNote: "公开资料，不使用学生账户或记录。",
      teacherCatalog: "打开教师题库",
      conceptCard: "学生概念",
      conceptOpen: "打开概念课程",
      guide: "教师指南",
      guideCopy: "此标准的答案、解题过程和教学提示",
      guideOpen: "打开教师指南",
      workbook: "学生练习册",
      workbookCopy: "此标准的练习题",
      workbookOpen: "打开学生练习册",
      recheck: "复测练习册",
      recheckCopy: "此标准的部分复测题 · 并非整个单元",
      recheckOpen: "打开复测资料",
      mock: "打开公开七年级模拟测验",
      footer: "G·MAP · 七年级 7.NS.A 学习计划",
      footerMap: "课程路线图",
      footerCatalog: "教师题库",
      review: "回顾上次学习",
      conceptTitle: "学习概念",
      contextTitle: "情境练习",
      guided: "引导练习",
      independent: "独立练习",
      check: "学习检查",
      recall: "回想上次学习的一点内容。",
      conceptDetail: "学习概念与例题。",
      contextDetail: "通过情境例题练习列式并解释运算顺序。",
      guidedDetail: "练习典型题并说明解题步骤。",
      independentDetail: "独立应用所选主题。",
      checkDetail: "检查今天学到的一项内容。",
    },
  };

  let locale = "ko";
  let getPlan = function () {
    return null;
  };
  let isGrade7 = function () {
    return false;
  };
  let getTopic = function () {
    return "rational-add";
  };
  let getGoal = function () { return "school-g7-nsa"; };
  let getCluster = function () { return "7.NS.A"; };

  let wasGrade7 = false;
  const $ = function (selector) {
    return document.querySelector(selector);
  };
  const set = function (selector, value) {
    const node = $(selector);
    if (node) node.textContent = value;
  };
  function href(topic, audience, mode, hash) {
    const standard = studyTopics.standardForCourse(getCluster(), topic);
    const url = new URL("./unit-workbook.html", location.href);
    url.search = "";
    Object.entries({
      cluster: getCluster(),
      standard: standard,
      mode: mode || "workbook",
      audience: audience,
      locale: locale,
      paper: "A4",
    }).forEach(function (entry) {
      url.searchParams.set(entry[0], entry[1]);
    });
    if (hash) url.hash = hash;
    return url.href;
  }
  function apply() {
    const active = isGrade7();
    const langSwitch = $("#plan-locale-switch");
    if (langSwitch) langSwitch.hidden = !active;
    const todayProblems = $("#today-problems");
    if (todayProblems) todayProblems.hidden = active;
    document
      .querySelectorAll(".plan-header > nav:not(.audience-switch) a")
      .forEach(function (link) {
        if (/assessment-entry\.html|diagnostic\.html/.test(link.href))
          link.hidden = active;
      });
    [
      "#assessment-import",
      "#roadmap-import",
      "#footer-assessment-link",
      "#footer-map-link",
      "#footer-catalog-link",
    ].forEach(function (selector) {
      const node = $(selector);
      if (node) node.hidden = active;
    });
    const mockLink = $("#grade7-mock-link");
    if (mockLink) mockLink.hidden = !active;
    document.getElementById("diagnostic-action").hidden = false;
    document.body.classList.toggle("g7-locale-active", active);
    if (!active) {
      if (!wasGrade7) return;
      wasGrade7 = false;
      document.documentElement.lang = "ko";
      document.title = "나의 학습 계획 | G·MAP";
      document.querySelector('meta[name="description"]').content =
        "진단 근거를 오늘의 개념 학습, 워크북, 숙제, 재확인으로 연결하는 G·MAP 학습 계획";
      $(".skip-link").textContent = "본문으로 바로가기";
      $(".plan-header > nav:not(.audience-switch)").setAttribute(
        "aria-label",
        "주요 탐색",
      );
      document
        .querySelectorAll(".plan-header > nav:not(.audience-switch) a")
        .forEach(function (link) {
          link.hidden = false;
        });
      [
        "나의 학습 계획",
        "학년별 성장 지도",
        "학교 평가 입력",
        "진단",
        "개념 교재",
        "경시",
      ].forEach(function (value, index) {
        $(".plan-header > nav:not(.audience-switch)").querySelectorAll("a")[
          index
        ].textContent = value;
      });
      $(".plan-header .brand").setAttribute("aria-label", "G·MAP 홈");
      $(".audience-switch").setAttribute(
        "aria-label",
        "학생용 또는 강사용 화면",
      );
      set("#student-workspace-link", "학생용");
      set("#teacher-workspace-link", "강사용");
      ["#student-workspace-link", "#teacher-workspace-link"].forEach(function (selector) {
        const link = $(selector);
        const url = new URL(link.href);
        url.searchParams.set("goal", getGoal());
        url.searchParams.delete("topic");
        url.searchParams.delete("locale");
        link.href = url.href;
      });
      set(
        "#plan-audience-eyebrow",
        document.body.dataset.audience === "teacher"
          ? "수업 자료"
          : "학습 계획",
      );
      const defaultHero = document.getElementById("plan-audience-title");
      defaultHero.replaceChildren();
      (document.body.dataset.audience === "teacher"
        ? ["수업 시간에 맞는", "자료를 고르세요."]
        : ["목표와 시간을 적고", "계획을 확인하세요."]
      ).forEach(function (line) {
        const span = document.createElement("span");
        span.className = "headline-line";
        span.textContent = line;
        defaultHero.append(span);
      });
      set(
        "#plan-audience-description",
        document.body.dataset.audience === "teacher"
          ? "수업 시간과 학생이 공부할 영역을 정해 주세요. 교안과 워크북을 함께 볼 수 있어요."
          : "학교 진도와 목표일을 정해 주세요. 시험 결과가 있으면 함께 반영할게요.",
      );
      set(
        "#plan-setup-title",
        document.body.dataset.audience === "teacher"
          ? "오늘 수업을 준비해 볼까요?"
          : "언제, 얼마나 공부할까요?",
      );
      $("#plan-form .primary-action").textContent =
        document.body.dataset.audience === "teacher"
          ? "수업 자료 보기"
          : "학습 계획 보기";
      document.querySelector(
        "#plan-form .section-heading .eyebrow",
      ).textContent = "01 · 목표와 시간";
      document.querySelector(
        "#plan-form .section-heading p:last-child",
      ).textContent =
        "첫 진단이나 모의고사 결과가 있어야 예상 점수를 볼 수 있어요.";
      ["#goal-id", "#target-date", "#study-days", "#minutes-per-day"].forEach(
        function (selector, index) {
          $(selector).closest("label").firstChild.textContent = [
            "목표 과정",
            "목표일",
            "주당 학습일",
            "하루 학습 시간",
          ][index];
        },
      );
      Array.from($("#goal-id").options).forEach(function (option, index) {
        option.textContent = [
          "Grade 6 학교 과정·배치",
          "Grade 7 · 7.NS.A 유리수 단원",
          "Grade 7 · 7.RP.A 비례 관계 단원",
          "SASMO Primary 6",
          "Grade 6 승급·선발 대비",
        ][index];
      });
      Array.from($("#study-days").options).forEach(function (option) {
        option.textContent = `주 ${option.value}일`;
      });
      Array.from($("#minutes-per-day").options).forEach(function (option) {
        option.textContent = `${option.value}분`;
      });

      document.querySelector("#grade7-priorities legend").textContent =
        "학습할 개념을 골라요";
      document.querySelector("#grade7-priorities .priority-help").textContent =
        "진단 전 직접 고르는 학습 주제예요. 학생의 약점이나 수준을 뜻하지 않아요.";
      document
        .getElementById("grade7-priorities")
        .setAttribute("aria-label", "7학년 유리수 학습 주제");

      $("#plan-locale-switch").setAttribute("aria-label", "학습 언어");
      $("#plan-form .section-heading h2").textContent =
        document.body.dataset.audience === "teacher"
          ? "오늘 수업을 준비해 볼까요?"
          : "언제, 얼마나 공부할까요?";
      set("#today-eyebrow", "03 · 오늘의 학습");
      set("#today-title", "오늘 무엇을, 얼마나 할까요?");
      set("#today-label", "오늘");
      set(".learning-loop .eyebrow", "04 · 공부 순서");
      set("#loop-title", "진단 뒤에는 이렇게 공부해요.");
      set("#footer-tagline", "G·MAP · 진단에서 오늘의 학습까지");
      return;
    }
    wasGrade7 = true;
    const cluster = getCluster(), course = studyTopics.courseForCluster(cluster),
      courseTopics = course.topics,
      c = Object.assign({}, copy[locale]),
      teacher = document.body.dataset.audience === "teacher",
      topic = getTopic(),
      topicCopy = courseTopics[locale][topic];
    const plan = getPlan();
    const rpa = cluster === "7.RP.A";
    if (rpa) {
      c.plan = locale === "en" ? "Learning plan" : locale === "zh-Hans" ? "学习计划" : "학습 계획";
      c.summary = c.plan;
      c.studentHero = locale === "en" ? ["Plan your Grade 7", "7.RP.A learning."] : locale === "zh-Hans" ? ["制定七年级", "7.RP.A 学习计划。"] : ["7.RP.A 비와 비례", "학습 계획을 세워요."];
      c.teacherHero = locale === "en" ? ["Prepare Grade 7", "7.RP.A resources."] : locale === "zh-Hans" ? ["准备七年级", "7.RP.A 教学资料。"] : ["7.RP.A 수업 자료를", "준비하세요."];
      c.studentIntro = locale === "en" ? "Choose a topic and study time, then use the public proportional-relationships workbook." : locale === "zh-Hans" ? "选择主题和学习时间，使用公开的正比例关系练习册。" : "학습 주제와 시간을 직접 골라 7.RP.A 공개 워크북으로 공부해요.";
      c.teacherIntro = locale === "en" ? "Choose a topic and class schedule. Open the matching public student and teacher workbook materials." : locale === "zh-Hans" ? "选择主题和授课时间，查看对应的公开学生与教师练习册资料。" : "학습 주제와 수업 시간을 정하고 주제에 맞는 공개 학생·교사용 워크북을 살펴보세요.";
      c.state = locale === "en" ? "Public 7.RP.A plan · diagnostic unavailable" : locale === "zh-Hans" ? "7.RP.A 公开计划 · 诊断暂未开放" : "7.RP.A 공개 학습 계획 · 진단 준비 중";
      c.noticeTitle = locale === "en" ? "The 7.RP.A diagnostic is not available." : locale === "zh-Hans" ? "7.RP.A 诊断暂未开放。" : "7.RP.A 개인 진단은 아직 제공하지 않아요.";
      c.noticeCopy = locale === "en" ? "Use the public mock exam, topic review, and workbook to study. The private diagnostic is not available yet." : locale === "zh-Hans" ? "可使用公开模拟测验、主题复习和练习册学习。私人诊断暂未开放。" : "공개 모의고사와 주제별 복습, 워크북으로 공부할 수 있어요. 개인 진단은 아직 제공하지 않아요.";
      c.roadmap = locale === "en" ? "Public 7.RP.A study" : locale === "zh-Hans" ? "7.RP.A 公开学习" : "7.RP.A 공개 학습";
      c.roadmapCopy = locale === "en" ? "Choose a topic and schedule, then use the public mock exam, review, and workbook." : locale === "zh-Hans" ? "选择主题和时间，并使用公开模拟测验、主题复习和练习册。" : "주제와 시간을 정한 뒤 공개 모의고사와 주제별 복습, 워크북으로 공부해요.";
      c.footer = locale === "en" ? "G·MAP · Grade 7 7.RP.A learning plan" : locale === "zh-Hans" ? "G·MAP · 七年级 7.RP.A 学习计划" : "G·MAP · 7.RP.A 학습 계획";
      c.teacherState = locale === "en" ? "7.RP.A · Selected topic materials" : locale === "zh-Hans" ? "7.RP.A · 所选主题资料" : "7.RP.A · 선택한 주제 자료";
      c.teacherHelp = locale === "en" ? "Public student and teacher workbook resources filtered by topic. No diagnostic or student record is included." : locale === "zh-Hans" ? "按主题筛选的公开学生与教师练习册资料，不含诊断或学生记录。" : "주제별로 필터링된 공개 학생·교사용 워크북 자료예요. 진단이나 학생 기록은 포함되지 않아요.";
      c.conceptOpen = locale === "en" ? "Open workbook concepts" : locale === "zh-Hans" ? "打开练习册概念" : "워크북 개념 열기";
      c.guideOpen = locale === "en" ? "Open 7.RP.A teacher guide" : locale === "zh-Hans" ? "打开 7.RP.A 教师指南" : "7.RP.A 교사용 지도서 열기";
      c.workbookOpen = locale === "en" ? "Open 7.RP.A student workbook" : locale === "zh-Hans" ? "打开 7.RP.A 学生练习册" : "7.RP.A 학생용 워크북 열기";
      c.contextDetail = locale === "en" ? "Apply proportional reasoning and percentages to worked examples and practice." : locale === "zh-Hans" ? "通过例题和练习应用比例关系与百分率。" : "예제와 연습 문제에서 비례와 백분율을 활용해요.";
      c.loopTitle = locale === "en" ? "Connect representations and apply proportional reasoning." : locale === "zh-Hans" ? "联系不同表示并应用比例推理。" : "여러 표현을 연결하고 비례를 활용해요.";
      c.loopSteps = locale === "en" ? [["Choose a topic", "A 7.RP.A topic you select"], ["Review concepts", "Use the workbook's embedded concepts and examples"], ["Connect representations", "Read tables, graphs, and equations"], ["Apply", "Practice proportions and percentages"], ["Check again", "Revisit the selected topic"]] : locale === "zh-Hans" ? [["选择主题", "自行选择 7.RP.A 主题"], ["学习概念", "使用练习册中的概念和例题"], ["联系表示", "阅读表格、图像和方程"], ["应用", "练习比例与百分率"], ["再次检查", "回顾所选主题"]] : [["주제 선택", "직접 고른 7.RP.A 주제"], ["개념 살펴보기", "워크북에 실린 개념과 예제 활용"], ["표현 연결하기", "표·그래프·식 읽기"], ["적용하기", "비례와 백분율 연습"], ["다시 확인", "고른 주제를 다시 살펴보기"]];
      c.conceptOpen = topic === "proportions-percent" ? (locale === "en" ? "Open examples and practice" : locale === "zh-Hans" ? "打开例题与练习" : "예제와 연습 열기") : c.conceptOpen;
    }
    document.documentElement.lang = locale;
    document.title = rpa
      ? locale === "en" ? "Grade 7 7.RP.A Learning Plan | G·MAP" : locale === "zh-Hans" ? "七年级 7.RP.A 学习计划 | G·MAP" : "7.RP.A 학습 계획 | G·MAP"
      : locale === "en" ? "My Learning Plan | G·MAP" : locale === "zh-Hans" ? "学习计划 | G·MAP" : "나의 학습 계획 | G·MAP";
    const description = document.querySelector('meta[name="description"]');
    description.content = rpa
      ? locale === "en" ? "A public Grade 7 7.RP.A study plan with topic-filtered workbook links." : locale === "zh-Hans" ? "七年级 7.RP.A 公开学习计划，提供按主题筛选的练习册链接。" : "7.RP.A 공개 학습 계획과 주제별 단원 워크북 링크"
      : locale === "en"
        ? "A public Grade 7 7.NS.A study plan with topic-filtered workbook links."
        : locale === "zh-Hans"
          ? "七年级 7.NS.A 公开学习计划，提供按主题筛选的练习册链接。"
          : "7.NS.A 공개 학습 계획과 주제별 단원 워크북 링크";
    $("#plan-locale-switch").setAttribute(
      "aria-label",
      locale === "en"
        ? "Learning language"
        : locale === "zh-Hans"
          ? "学习语言"
          : "학습 언어",
    );
    $(".skip-link").textContent = c.skip;
    const nav = $(".plan-header > nav:not(.audience-switch)");
    nav.setAttribute("aria-label", c.nav);
    const navLinks = nav.querySelectorAll("a");
    [c.plan, c.roadmap, c.assess, c.diagnostic, c.concept, c.sasmo].forEach(
      function (value, index) {
        navLinks[index].textContent = value;
      },
    );
    const headerRoadmap = new URL(navLinks[1].href);
    headerRoadmap.search = "";
    headerRoadmap.searchParams.set("grade", "7");
    headerRoadmap.searchParams.set("locale", locale);
    headerRoadmap.hash = "grade-map";
    navLinks[1].href = headerRoadmap.href;
    $(".plan-header .brand").setAttribute(
      "aria-label",
      locale === "en"
        ? "G·MAP home"
        : locale === "zh-Hans"
          ? "G·MAP 首页"
          : "G·MAP 홈",
    );
    $(".audience-switch").setAttribute("aria-label", c.audience);
    set("#student-workspace-link", c.student);
    set("#teacher-workspace-link", c.teacher);
    $("#plan-locale-switch")
      .querySelectorAll("[data-plan-locale]")
      .forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.planLocale === locale),
        );
      });
    set(
      "#plan-audience-eyebrow",
      c.eyebrow || (teacher ? c.teacherHead : c.plan),
    );
    const h = $("#plan-audience-title");
    h.replaceChildren();
    (teacher ? c.teacherHero : c.studentHero).forEach(function (line) {
      const span = document.createElement("span");
      span.className = "headline-line";
      span.textContent = line;
      h.append(span);
    });
    set(
      "#plan-audience-description",
      teacher ? c.teacherIntro : c.studentIntro,
    );
    $("#plan-form .section-heading .eyebrow").textContent = c.setup;
    set("#plan-setup-title", teacher ? c.teacherSetup : c.studentSetup);
    $("#plan-form .section-heading p:last-child").textContent = c.setupHelp;
    [
      ["#goal-id", c.goal],
      ["#target-date", c.date],
      ["#study-days", c.days],
      ["#minutes-per-day", c.minutes],
    ].forEach(function (entry) {
      entry[0] &&
        ($(entry[0]).closest("label").firstChild.textContent = entry[1]);
    });
    const goalOptions = $("#goal-id").options;
    const goalLabels = {
      "school-g6": ["Grade 6", "六年级", "Grade 6"],
      "school-g7-nsa": ["Grade 7 · 7.NS.A", "七年级 · 7.NS.A", "Grade 7 · 7.NS.A 유리수"],
      "school-g7-rpa": ["Grade 7 · 7.RP.A", "七年级 · 7.RP.A", "Grade 7 · 7.RP.A 비례 관계"],
      "sasmo-primary6": ["SASMO Primary 6", "SASMO 小学六年级", "SASMO Primary 6"],
      "promotion-g6": ["Grade 6 promotion", "六年级升学", "Grade 6 승급"],
    };
    Array.from(goalOptions).forEach(function (option) {
      const labels = goalLabels[option.value];
      if (labels) option.textContent = labels[locale === "en" ? 0 : locale === "zh-Hans" ? 1 : 2];
    });
    Array.from($("#study-days").options).forEach(function (option) {
      option.textContent =
        locale === "en"
          ? `${option.value} days`
          : locale === "zh-Hans"
            ? `每周 ${option.value} 天`
            : `주 ${option.value}일`;
    });
    Array.from($("#minutes-per-day").options).forEach(function (option) {
      option.textContent =
        locale === "en"
          ? `${option.value} minutes`
          : locale === "zh-Hans"
            ? `每天 ${option.value} 分钟`
            : `하루 ${option.value}분`;
    });
    const fieldset = $("#grade7-priorities");
    fieldset.querySelector("legend").textContent =
      locale === "en"
        ? "Choose a topic to study"
        : locale === "zh-Hans"
          ? "选择学习主题"
          : "학습할 개념을 골라요";
    fieldset.querySelector(".priority-help").textContent =
      locale === "en"
        ? "Choose a topic for practice. It does not describe a weakness or ability level."
        : locale === "zh-Hans"
          ? "自行选择练习主题，不代表学生的弱项或水平。"
          : "직접 고르는 학습 주제예요. 학생의 약점이나 수준을 뜻하지 않아요.";
    fieldset.querySelector(".priority-options[role='radiogroup']").setAttribute(
        "aria-label",
        locale === "en" ? `Grade 7 ${cluster} study topics` : locale === "zh-Hans" ? `七年级 ${cluster} 学习主题` : `7학년 ${cluster} 학습 주제`,
      );
    fieldset
      .querySelectorAll("input[name='priority-g7']")
      .forEach(function (input) {
        const topic = courseTopics[locale][input.value];
        const label = input.parentElement;
        label.hidden = !topic;
        input.disabled = !topic;
        if (topic) {
          label.querySelector("b").textContent = topic[0];
          label.querySelector("small").textContent = topic[1];
        }
      });
    $("#plan-form .primary-action").textContent = teacher
      ? c.teacherSubmit
      : c.studentSubmit;
    set("#plan-state", c.state);
    set("#plan-title", c.summary);
    if (plan && ["school-g7-nsa", "school-g7-rpa"].includes(plan.goal.id)) {
      const schedule = rpa
        ? locale === "en" ? `Planned for ${plan.availability.studyDaysPerWeek} days per week and ${plan.availability.minutesPerDay} minutes per day. You choose the topic; this public plan does not predict results or assess ability.`
          : locale === "zh-Hans" ? `计划按每周 ${plan.availability.studyDaysPerWeek} 天、每天 ${plan.availability.minutesPerDay} 分钟安排。主题由你选择；本公开计划不预测结果或评估能力。`
            : `주 ${plan.availability.studyDaysPerWeek}일, 하루 ${plan.availability.minutesPerDay}분을 기준으로 한 공개 계획이에요. 주제는 직접 고르며 성적을 예측하거나 능력을 평가하지 않아요.`
        :
        locale === "en"
          ? `Planned for ${plan.availability.studyDaysPerWeek} days per week and ${plan.availability.minutesPerDay} minutes per day. You choose the topic; this plan does not assess ability or weaknesses. The private diagnostic and result-based level comparison are under review.`
          : locale === "zh-Hans"
            ? `计划按每周 ${plan.availability.studyDaysPerWeek} 天、每天 ${plan.availability.minutesPerDay} 分钟安排。主题由你选择；本计划不判断能力或弱项。私人诊断和基于结果的水平比较仍在审核中。`
            : `주 ${plan.availability.studyDaysPerWeek}일, 하루 ${plan.availability.minutesPerDay}분을 기준으로 한 계획이에요. 주제는 직접 고르며 약점이나 수준을 판정하지 않아요. 개인 진단과 결과 기반 수준 비교는 검수 중입니다.`;
      set("#plan-description", schedule);
      set(
        "#plan-title",
        locale === "en"
          ? `${plan.calendar.calendarWeeks}-week learning plan`
          : locale === "zh-Hans"
            ? `${plan.calendar.calendarWeeks} 周学习计划`
            : `${plan.calendar.calendarWeeks}주 학습 계획`,
      );
      set(
        "#days-remaining",
        locale === "en"
          ? `${plan.calendar.daysRemaining} days`
          : locale === "zh-Hans"
            ? `${plan.calendar.daysRemaining} 天`
            : `${plan.calendar.daysRemaining}일`,
      );
      set(
        "#study-day-count",
        locale === "en"
          ? `${plan.calendar.studyDays} days`
          : locale === "zh-Hans"
            ? `${plan.calendar.studyDays} 天`
            : `${plan.calendar.studyDays}일`,
      );
      set(
        "#capacity-minutes",
        locale === "en"
          ? `${plan.calendar.usableMinutes.toLocaleString("en-US")} min`
          : locale === "zh-Hans"
            ? `${plan.calendar.usableMinutes.toLocaleString("zh-Hans")} 分钟`
            : `${plan.calendar.usableMinutes.toLocaleString("ko-KR")}분`,
      );
      set("#goal-program", `Grade 7 · ${cluster}`);
      $(".plan-numbers dt").textContent = c.remaining;
      $(".plan-numbers div:nth-child(2) dt").textContent = c.studyDays;
      $(".plan-numbers div:nth-child(3) dt").textContent = c.available;
    }
    set(
      "#prediction-label",
      locale === "en"
        ? "Diagnostic access"
        : locale === "zh-Hans"
          ? "诊断权限"
          : "진단 진행 상태",
    );
    set("#prediction-title", c.noticeTitle);
    set("#prediction-copy", c.noticeCopy);
    const mainWorkbookLink = $("#diagnostic-action");
    mainWorkbookLink.hidden = false;
    mainWorkbookLink.textContent = teacher
      ? c.guideOpen
      : c.mockWorkbook || c.workbookOpen;
    mainWorkbookLink.href = href(
      topic,
      teacher ? "teacher" : "student",
      "workbook",
    );
    const mock = new URL("./" + course.mockPage, location.href);
    mock.searchParams.set("locale", locale);
    mockLink.href = mock.href;
    mockLink.textContent = c.mock;
    set("#roadmap-title", c.roadmap);
    set("#roadmap-intro-copy", c.roadmapCopy);
    $(".roadmap-heading .eyebrow").textContent =
      locale === "en"
        ? "02 · Readiness"
        : locale === "zh-Hans"
          ? "02 · 学习准备"
          : "02 · 학습 준비";
    set(
      "#grade7-plan-notice",
      locale === "ko"
        ? "7.NS.A 개인 진단과 결과 기반 수준 비교는 검수 중입니다. GFIELD 공개 단원 워크북이나 모의고사로 시작할 수 있어요."
        : c.noticeCopy,
    );
    set("#today-eyebrow", c.today);
    set("#today-title", c.todayTitle);
    set("#today-label", c.total);
    set("#today-plan-note", c.todayNote);
    set(
      ".learning-loop .eyebrow",
      c.loopLabel ||
        (locale === "en" ? "04 · Study sequence" : "04 · 学习顺序"),
    );
    set("#loop-title", c.loopTitle);
    (c.loopSteps || c.loop).forEach(function (step, index) {
      set(`#loop-step-${index + 1}-title`, step[0]);
      set(`#loop-step-${index + 1}-copy`, step[1]);
    });
    set("#teacher-title", c.teacherTitle);
    $("#teacher-pack .section-heading .eyebrow").textContent = c.teacherHead;
    $("#teacher-pack .section-heading p:last-child").textContent =
      c.teacherHelp;
    set(".teacher-context span", c.preview);
    set("#teacher-pack-state", `${topicCopy[0]} · ${cluster}`);
    set(".teacher-context small", c.teacherNote);
    set(".teacher-context a", c.teacherCatalog);
    set("#footer-tagline", c.footer);
    set("#footer-map-link", c.footerMap);
    set("#footer-catalog-link", c.footerCatalog);
    const anchor = studyTopics.anchorForCourse(cluster, topic);
    const contextTopic = topic === "rational-context" || topic === "proportions-percent";
    const conceptDesc = contextTopic
      ? c.contextDetail
      : locale === "en"
        ? `Review ${topicCopy[0].toLowerCase()} concepts and examples.`
        : locale === "zh-Hans"
          ? `学习${topicCopy[0]}的概念与例题。`
          : `${topicCopy[0]} 개념과 예제를 살펴봐요.`;
    const resources = [
      [
        c.conceptCard,
        conceptDesc,
        href(topic, "student", "workbook", anchor),
        c.conceptOpen,
      ],
      [c.guide, c.guideCopy, href(topic, "teacher", "workbook"), c.guideOpen],
      [
        c.workbook,
        c.workbookCopy,
        href(topic, "student", "workbook"),
        c.workbookOpen,
      ],
      [
        c.recheck,
        c.recheckCopy,
        href(topic, "teacher", "recheck"),
        c.recheckOpen,
      ],
    ];
    const cards = $("#teacher-grid");
    cards.replaceChildren();
    resources.forEach(function (row, index) {
      const card = document.createElement("article"),
        num = document.createElement("span"),
        title = document.createElement("h3"),
        desc = document.createElement("p"),
        link = document.createElement("a");
      num.textContent = String(index + 1).padStart(2, "0");
      title.textContent = row[0];
      desc.textContent = row[1];
      link.href = row[2];
      link.textContent = row[3];
      card.append(num, title, desc, link);
      cards.append(card);
    });
    const blockCopy = {
      review: [c.review, c.recall],
      concept: [contextTopic ? c.contextTitle : c.conceptTitle, conceptDesc],
      guided: [c.guided, c.guidedDetail],
      independent: [c.independent, c.independentDetail],
      check: [c.check, c.checkDetail],
    };
    document
      .querySelectorAll("#today-blocks li")
      .forEach(function (item, index) {
        const id = ["review", "concept", "guided", "independent", "check"][
            index
          ],
          pair = blockCopy[id],
          title = item.querySelector("a,strong"),
          detail = item.querySelector("small"),
          original = plan && plan.today.blocks[index];
        title.textContent = pair[0];
        detail.textContent = pair[1];
        if (id === "concept")
          title.href = href(topic, "student", "workbook", anchor);
        else if (["guided", "independent", "check"].includes(id))
          title.href = href(topic, "student", "workbook", "unit-practice");
        if (original) {
          const n = original.minutes;
          item.querySelector("b").textContent =
            locale === "en"
              ? `${n} min`
              : locale === "zh-Hans"
                ? `${n} 分钟`
                : `${n}분`;
        }
      });
    if (plan) {
      $("#today-problems").hidden = true;
      set(
        "#today-minutes",
        locale === "en"
          ? `${plan.today.totalMinutes} min`
          : locale === "zh-Hans"
            ? `${plan.today.totalMinutes} 分钟`
            : `${plan.today.totalMinutes}분`,
      );
      set(
        "#today-problems",
        locale === "en"
          ? `About ${plan.today.totalProblemCount} items`
          : locale === "zh-Hans"
            ? `约 ${plan.today.totalProblemCount} 题`
            : `${plan.today.totalProblemCount}문항 내외`,
      );
    }
    const audienceUrl = function (selector) {
      const url = new URL($(selector).href);
      const audience = url.searchParams.get("audience");
      const hash = url.hash;
      url.search = "";
      url.searchParams.set("audience", audience);
      url.searchParams.set("goal", getGoal());
      url.searchParams.set("locale", locale);
      url.searchParams.set("topic", topic);
      url.hash = hash;
      return url.href;
    };
    const studentUrl = audienceUrl("#student-workspace-link");
    const teacherUrl = audienceUrl("#teacher-workspace-link");
    $("#student-workspace-link").href = studentUrl;
    $("#teacher-workspace-link").href = teacherUrl;
    set(
      "#today-description",
      locale === "en"
        ? `You selected ${topicCopy[0]}. This is a learner-chosen topic, not a diagnosis or placement.`
        : locale === "zh-Hans"
          ? `你选择了“${topicCopy[0]}”。这是自行选择的学习主题，不是诊断或分班结果。`
          : `선택한 학습 주제는 ${topicCopy[0]}입니다. 직접 고른 주제이며 약점이나 수준을 판정하지 않습니다.`,
    );
  }
  function setLocale(value, updateUrl) {
    locale = value;
    try {
      localStorage.setItem("gfield-boarding-locale:v1", locale);
    } catch (_error) {}
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("locale", locale);
      history.replaceState({}, "", url);
    }
    apply();
  }
  function init(options) {
    getPlan = options.getPlan;
    isGrade7 = options.isGrade7;
    getTopic = options.getTopic;
    getGoal = options.getGoal || getGoal;
    getCluster = options.getCluster || getCluster;
    const params = new URLSearchParams(location.search),
      requested = params.get("locale");
    let saved = "ko";
    try {
      saved = localStorage.getItem("gfield-boarding-locale:v1") || "ko";
    } catch (_error) {}
    locale =
      requested === "en-SG"
        ? "en"
        : ["ko", "en", "zh-Hans"].includes(requested)
          ? requested
          : ["ko", "en", "zh-Hans"].includes(saved)
            ? saved
            : "ko";
    $("#plan-locale-switch")
      .querySelectorAll("[data-plan-locale]")
      .forEach(function (button) {
        button.addEventListener("click", function () {
          setLocale(button.dataset.planLocale, true);
        });
      });
    apply();
  }
  window.GFIELDGrade7NSAPlanLocale = Object.freeze({
    init: init,
    refresh: apply,
    getLocale: function () {
      return locale;
    },
    setLocale: setLocale,
  });
})();
