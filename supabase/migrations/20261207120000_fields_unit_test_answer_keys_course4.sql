-- 4과정 권별 테스트 정답도 같은 비공개 표에 둔다(원장 2026-12-07 「g까지 완성」). book_id = course-04-<g|a><n>. 정답 값은 git에 쓰지 않는다.
alter table public.fields_unit_test_answer_keys drop constraint if exists fields_unit_test_answer_keys_book_id_check;
alter table public.fields_unit_test_answer_keys add constraint fields_unit_test_answer_keys_book_id_check
  check (book_id ~ '^(book-[0-9]{2}|course-0[234]-[ag][1-5]|selection-(k[67]|g1)-[0-9]{4}-[0-9]{2})$');
