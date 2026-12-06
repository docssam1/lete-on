/* 사진 읽기 서버 설정. endpoint 가 비어 있으면 사진 읽기는 꺼지고 "글로 찾기"만 동작한다.
   anonKey 를 쓰는 서버(Supabase 등)일 때만 채운다. 비밀 키(OpenAI 등)는 절대 여기에 넣지 않는다. */
window.ADVISOR_PHOTO = { endpoint: "", anonKey: "" };
