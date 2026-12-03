# Protected page storage

Exam page images can be served by the existing protected page functions from a
private Storage bucket. The exam API, grant check, and signed GET contract stay
the same. `storage-assets-entry.ts` is the read-only deployment entry; its
`bank-private.json` mapping is generated outside the public checkout.

The server validates the session, active account, per-exam grant, origin,
signature, and ten-minute expiry before reading Storage. Each mapped image must
match its expected byte length and SHA-256. A public or missing bucket, missing
object, or integrity mismatch fails closed. The response contains JPEG bytes
with `private, no-store`; it never redirects to a Storage URL.

No importer, bucket creation, upload, deletion, or key management route belongs
in the final reader deployment. Migration payloads and run-specific test
credentials remain outside Git. Keep verified rollback sources and validate old
signed URLs before switching a published edition's storage.

Regression checks:

```sh
node --test highschool-selection/tests/private-storage-assets.test.mjs
node --test highschool-selection/tests/launch-exams-core.test.mjs highschool-selection/tests/promo-course-navigation.test.cjs
```

## 학습도우미 JSON

운영 시험지 버킷 `highselect-private-pages`는 JPEG 전용이다. 학습도우미는 전용 버킷
`highselect-private-study`에 `application/json`을 저장한다. 버킷은 비공개이고
객체 크기 상한은 300,000바이트다. 학생 브라우저에는 저장소 직접 접근 권한을
부여하지 않는다. [Supabase 비공개 버킷](https://supabase.com/docs/guides/storage/buckets/fundamentals)

승인한 문항의 체크섬을 입력으로 `build-protected-study-release.mjs`를 실행한다.
기준 은행은 현재 운영 함수의 보호 번들에서 가져와야 한다. 이 도구는 기준 은행의
공개 정보가 실제 운영 카탈로그와 다르거나 승인 체크섬이 일치하지 않으면 중단한다.
현행 시험과 관리자 참고 자료를 보존하고 학습 목록만 추가한다.

승인 자료로 생성한 디렉터리를 보호 작업 환경에서 다음과 같이 전달한다.
`HIGHSELECT_STUDY_STORAGE_KEY`는 해당 환경에 등록된 서버용 비밀 키다.

```sh
node highschool-selection/scripts/upload-protected-study-assets.mjs --dir "$STUDY_RELEASE_DIR"
node highschool-selection/scripts/upload-protected-study-assets.mjs --dir "$STUDY_RELEASE_DIR" --verify-only
```

첫 명령은 파일이 없을 때만 체크섬 경로에 올린다. 경로가 이미 존재하면 읽어 바이트
길이와 해시를 확인한다. 중단 후 같은 자료로 다시 실행할 수 있다. 두 번째 명령은
보관함과 파일을 읽기만 한다. 70회 전체를 공개할 때 `verified`는 2,550이어야 한다.
검증 후 학습 목록을 담은 함수를 배포하고 그 뒤 학생 화면을 반영한다. 학생 계정으로
두 학습 경로를 확인하고, 권한 없는 회차·다른 학생의 결과 접근과 저장소 직접 접근이
거부되는지 확인한다. [Supabase 파일 올리기](https://supabase.com/docs/guides/storage/uploads/standard-uploads)

2026-12-03에는 70회·2,550문항의 시험 ID, 판본과 공개 메타데이터가 검수본 대조표와
같음을 확인했다. 로컬 모의 배포에서 검수본의 2,550개 JSON을 모두 생성하고 읽어
체크섬을 확인했다. 이 검사는 운영 공개 정보를 바탕으로 만든 시험 자료를 사용했다.
실제 운영 보호 번들과 학생 계정 확인은 공개 승인 후에 이어진다.
