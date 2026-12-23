// 1번 미션의 두 사건(원장 2026-12-23 「원본 만든 게 아깝잖아 book 모드 스토리모드2」). 원리는 같고 사건 · 장소 · 수만 다르다.
// 책 모드 = 교재 미션 이름과 핵심 원리만 따르고 글 · 그림 · 문제는 새로 만든 것. 스토리 모드 = 같은 원리의 다른 사건.
// talk: 책 모드의 대사 이름 → 이 사건에서 쓸 대사 이름(없으면 같은 대사)
export const CASES = {
  book: {
    id: "book", mode: "책 모드", title: "비밀 연구소의 보석 상자", note: "잠긴 금고 문을 열어요", seals: "stamps", told: "mission", seen: "seen", room: "금고 방", pick: "pick-mission", wide: "wide-mission", wait: "연구소 불을 켜는 중이에요",
    start: "문 열러 가기", nav: "문 열기", act: "문 열기", done: "문이 열렸어요!", card: "문을 열었어요!", sub: "보석을 가장 적게 옮겨 문을 열어요", boxes: [4, 8, 6], sum: "4 + 8 + 6",
    learn: [[4, 8, 6], [3, 8, 4]], talk: {},
    story: [["s1", "enter"], ["s2", "dream"], ["s3", "try", "rattle"], ["s4", "alarm", "alarm"], ["s5", "note"], ["s6", "boxes", "tap"], ["s7", "hop"], ["s8", "ready"]]
  },
  story: {
    id: "story", mode: "스토리 모드", title: "불 꺼진 등대", note: "멈춘 등불을 다시 돌려요", seals: "stamps2", told: "mission2", seen: "seen2", room: "등대 꼭대기", pick: "pick-lamp", wide: "wide-lamp", wait: "등대로 올라가는 중이에요",
    start: "등대 켜러 가기", nav: "등대 켜기", act: "등대 켜기", done: "등대가 켜졌어요!", card: "등대를 켰어요!", sub: "보석을 가장 적게 옮겨 등대를 켜요", boxes: [9, 7, 5], sum: "9 + 7 + 5",
    learn: [[9, 7, 5], [4, 3, 11]], talk: { a2: "l-a2", a2b: "l-a2b", a3: "l-a3", a4: "l-a4", a5: "l-a5", b1: "l-b1", b2: "a2", b2b: "a2b", b3: "l-b3", b4: "l-b4", m4: "l-m4", o7: "l-o7", e1: "l-e1" },
    story: [["l-s1", "storm", "thunder"], ["l-s2", "lost", "horn"], ["l-s3", "enter", "creak"], ["l-s4", "weigh"], ["l-s5", "note"], ["l-s6", "boxes", "tap"], ["s7", "hop"], ["l-s8", "ready"]]
  }
};
let now = CASES.book;
export const caseNow = () => now, setCase = (id) => (now = CASES[id] || CASES.book);
