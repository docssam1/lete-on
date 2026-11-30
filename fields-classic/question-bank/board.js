// 판서 하나만 따로 보기 — board.html?id=<권>/<판서 열쇠>&course=2|3
// 덱(study.html)과 같은 손글씨 판서(concept-board.js)를 덱 없이 연다: 판서 안의 ‹ ›·멈추기·처음부터로 넘긴다(deckNav 끔).
// 사고력 문제은행 대수 권 카드의 「개념 모아 보기」(course2-list.js conceptsGather)가 여기로 온다.
import { mountConceptBoard } from "./concept-board.js?v=20261129j";
import { BOARDS } from "./concept-boards.js?v=20261125k";

const params = new URLSearchParams(location.search);
const id = params.get("id") || "";
const course = params.get("course") === "3" ? 3 : 2;
const back = document.getElementById("back");
back.href = `./similar.html?course=${course}`;
back.lastChild.textContent = ` ${course}과정`;
const title = BOARDS[id]?.title || "판서";
document.getElementById("title").textContent = title;
document.title = `${title} · 판서`;
mountConceptBoard(document.getElementById("board"), { board: id });
