# FRAME ATLAS — 다음 Codex 계정 시작 안내

## 작업 위치와 기준본

- 현재 수정 작업본: `D:\Liberal\Downloads\어사이드 프로젝트\FRAME_ATLAS_WORK_20261126\CODEX_FRAME_ATLAS_RECOVERY_20261203`
- 상위 작업 폴더: `D:\Liberal\Downloads\어사이드 프로젝트\FRAME_ATLAS_WORK_20261126`
- 읽기 전용 기준본: `D:\Liberal\Downloads\어사이드 프로젝트\FRAME_ATLAS_WORK_20261126\FRAME_ATLAS_GITHUB_REPLACEMENT_APP_COMPLETENESS_DEV_20261201_FINAL_SUBMISSION_20261203`
- 작업본을 유지한다. 기준본을 다시 복사하거나 작업본을 초기화하지 않는다.

## 작업 전에 읽을 문서

1. 먼저 `FRAME_ATLAS_NON_REGRESSION_RULES.md`를 처음부터 끝까지 읽는다.
2. 다음으로 `RECOVERY_CHANGELOG_20261203.md`와 이 인계 문서를 읽는다.
3. 이미 수행한 이미지 감사를 반복하지 말고 저장된 `IMAGE_HTTP_RESPONSE_AUDIT_20261203.json`을 참고한다.

## 저장된 파일

### 앱 구현 및 기존 복구 변경

- `index.html` — 초기 화면/초기화 복구가 반영된 앱 진입 파일. 이미지 보정 스크립트 연결은 한 번이며, 데이터 스크립트 이후 렌더 함수 실행 전에 적용된다.
- `runtime-audit.js` — 기존 런타임 감사 버전 동기화.
- `assets/photo-cover-recovery-mmca-v14.25.js` — 국립현대미술관 서울관 장소 ID `fa3-012` 대표사진 복구.
- `assets/photo-cover-http-repairs-20261203.js` — 실제 JPEG 응답을 확인한 장소 대표사진 5건.
- `assets/actual-shoot-cases.js` — 기존 Layer 26 촬영사례의 사진 URL 및 이미지 출처 URL 교체.
- `RUN_FRAME_ATLAS_EDGE.cmd`, `local-preview-server.js` — 사용자가 자기 Edge에서 작업본을 확인하기 위한 기존 로컬 실행 도구. Codex 브라우저 보안 우회용이 아니다.

### 데이터·인계·검사 기록

- `IMAGE_HTTP_RESPONSE_AUDIT_20261203.json` — URL 729개 감사 결과.
- `FRAME_ATLAS_NON_REGRESSION_RULES.md` — 영구 회귀 방지 규칙.
- `RECOVERY_CHANGELOG_20261203.md` — 작업 내역, 감사 결과, 미완료 목록.
- 진단 스크립트는 상위 작업 폴더에 보존: `image-inspect.cjs`, `image-response-audit.cjs`, `image-candidate-audit.cjs`, `image-targeted-probe.cjs`. 앱 HTML에 연결하지 않는다.

## 기준 데이터 보존 상태

- 장소 637개와 고유 Place ID 637개: 이전 정적 확인에서 유지.
- 촬영사례 92건과 고유 ShootCase ID 92개: 이전 정적 확인에서 유지. Layer 26 수정은 새 사례 추가가 아니다.
- 제주 장소 25개: 현재 카탈로그 25/25, 전국 분포 데이터 25/25, 좌표 원장 매칭 25/25가 확인됐다.
- 제주 25개 핀의 브라우저 실제 표시 여부는 아직 확인하지 않았다. 주소·좌표·핀·캐시를 새로 만들거나 임의 변경하지 않는다.
- 개인 저장 데이터, 프로젝트, 지도 데이터 및 기존 출처·권리 메모를 보존한다.

## 이미 완료한 이미지 감사와 적용 내역

기존 URL 감사는 총 729개였다. 이미지 바이트 응답 695개, 예외 34개(HTTP 오류 11, MIME 불일치 2, 네트워크 오류 14, 시그니처 미확인 3, HTML 응답 3, 시간 초과 1)로 분류했다. 예외 34개를 모두 고장난 URL로 단정하면 안 된다. 특히 네트워크 오류와 시간 초과는 원본 오류와 구분한다.

### 적용한 대표사진 5건

- `fa3-new-036` 금호미술관 — `https://k-artnow.com/data/content/2026/09/3_7ef605fc8dba5425d6965fbd4c8fbe1f.jpg` — HTTP 206, `image/jpeg`, JPEG 바이트.
- `fa3-new-170` 명동예술극장 — `https://www.ntck.or.kr/assets/images/information/seats/md/2%EC%B8%B5-3%EC%97%B4-24%EB%B2%88.jpg` — HTTP 206, `image/jpeg`, JPEG 바이트.
- `fa3-new-183` 양구 박수근미술관 — `https://img2.daumcdn.net/thumb/R658x0.q70/?fname=https%3A%2F%2Ft1.daumcdn.net%2Fnews%2F202006%2F30%2Fkoreaherald%2F20200630101708532zwnt.jpg` — HTTP 206, `image/jpeg`, JPEG 바이트.
- `fa3-new-198` 거제 매미성 — `https://t1.daumcdn.net/news/202607/26/551753-slRgb6U/20260726205549994feai.jpg` — HTTP 206, `image/jpeg`, JPEG 바이트.
- `fa3-new-294` 아원고택·아원갤러리 — `https://cdn.living-sense.co.kr/news/photo/201701/20170113_2_bodyimg_33135.jpg` — HTTP 200, `image/jpeg`, JPEG 바이트.

각 장소의 출처 페이지와 원래 이미지 후보·권리 기록은 `assets/photo-cover-http-repairs-20261203.js`에 남아 있다. 사진 재사용 권리가 확보됐다고 표시하지 않는다. 국립현대미술관 서울관 `fa3-012`는 이전 복구 스크립트에 포함된 기존 이미지 변경이다.

Layer 26 기존 사례 `W2-SC-20261104-PLUSJUN-002` / Place ID `fa3-new-138`의 403 URL을 공식 Vogue 이미지로 교체했다. 응답은 HTTP 206, `image/jpeg`, JPEG 바이트였다. ShootCase ID와 Place ID는 유지했고, 기존 사례를 신규 개선으로 중복 계상하지 않는다.

## 미완료 작업 및 다음 순서

1. **제주 25곳 실제 지도 핀 표시 확인 및 필요 시 최소 복구.** 데이터·좌표는 있다. 지도 브라우저 화면은 미검증이다. 먼저 기존 지도 코드와 현재 화면의 제주 핀 표시 여부를 확인한다. 표시 조건만 문제면 최소 범위로 고치고, 필요하면 해당 기능만 확인한다.
2. **미표시 장소 대표사진 약 10곳.** 저장된 감사에서 실제 HTTP 오류/HTML 응답과 환경 네트워크 오류를 구분하고, 장소가 확인된 실제 이미지 응답 후보만 수정한다.
3. **촬영사례 이미지 미표시 개선.** 92건/ID를 유지한다. URL 없음, 응답 실패, 이미지 바이트 응답 후 앱 표시 실패를 구분한다. 실제 촬영컷임을 확인한 이미지에 한해 연결한다. 장소 참고사진을 촬영컷으로 승격하지 않는다.
4. **현대제철 당진제철소·인천아시아드주경기장 사진의 정확한 장소 연결.** 현재 장소 마스터에 일치하는 Place ID가 없고 참고 레코드의 `placeIds`가 비어 있어 미연결 상태다. 인천아시아드의 현재 직접 이미지 URL은 HTML 응답이었다. 정확한 기존 ID 및 이미지 응답이 확인될 때만 연결한다. ID를 생성하거나 비슷한 장소에 연결하지 않는다.

## 반복하지 말아야 할 완료 조사

- 작업본의 729개 전체 이미지 URL 감사를 다시 실행하지 않는다. 결과는 `IMAGE_HTTP_RESPONSE_AUDIT_20261203.json`에 있다.
- 위 대표사진 5개와 Layer 26 이미지의 직접 응답/MIME/시그니처 검사를 반복하지 않는다.
- 기준본 재복사, 전체 데이터 재검사, 새 이미지 광범위 검색, 앱 재구축은 하지 않는다.
- 브라우저 테스트를 완료했다고 보고하지 않는다. 실제 화면 검증이 아직 필요한 것은 제주 핀 표시 및 사용자가 요청한 후속 표시 확인이다.
- GitHub·공개 사이트 배포, 기준본 수정, 사용자 데이터 초기화는 금지한다.

## 다음 계정에서 붙여넣을 작업 시작 지시문

```text
FRAME ATLAS 복구 작업을 기존 수정본에서 이어서 진행한다.

작업본:
D:\Liberal\Downloads\어사이드 프로젝트\FRAME_ATLAS_WORK_20261126\CODEX_FRAME_ATLAS_RECOVERY_20261203

기준본은 읽기 전용이며 수정하지 않는다:
D:\Liberal\Downloads\어사이드 프로젝트\FRAME_ATLAS_WORK_20261126\FRAME_ATLAS_GITHUB_REPLACEMENT_APP_COMPLETENESS_DEV_20261201_FINAL_SUBMISSION_20261203

먼저 작업본의 FRAME_ATLAS_NON_REGRESSION_RULES.md, RECOVERY_CHANGELOG_20261203.md, NEXT_CODEX_START_HERE_20261203.md를 읽는다. 기존 작업본을 재복사하거나 초기화하지 않는다. 장소 637개/Place ID, 촬영사례 92건/ShootCase ID, 제주 25곳의 기존 좌표·주소·핀, 개인 데이터와 출처 기록을 보존한다.

다음 순서로 진행한다.
1. 제주 25곳의 실제 지도 핀 표시를 확인하고, 미표시라면 원인을 찾아 해당 표시 경로만 최소 수정한다.
2. 남은 대표사진 미표시 약 10곳을 처리한다.
3. 촬영사례 이미지 미표시를 실제 촬영컷 기준으로 개선한다.
4. 현대제철 당진제철소와 인천아시아드주경기장 사진을 정확한 기존 Place ID에 연결할 수 있는지 확인한다. 정확한 기존 ID가 없으면 만들지 말고 미연결 참고자료로 둔다.

이미 완료된 729 URL 감사, 대표사진 5건 응답 검사, Layer 26 이미지 응답 검사를 반복하지 않는다. 보존된 감사 JSON과 변경 로그를 사용한다. HTTP 이미지 응답·MIME·바이트와 장소/촬영컷 일치를 구분하고, 네트워크 오류를 URL 실패로 단정하지 않는다. 화면 표시를 검증하지 않았다면 검증했다고 보고하지 않는다. 변경 전 체크포인트를 남기고 한 기능씩 수정·저장·회귀 확인한 뒤 changelog에 기록한다. 기준본, GitHub, 공개 사이트는 변경하거나 배포하지 않는다.
```
