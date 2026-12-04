# FRAME ATLAS 복구 변경 로그 — 2026-12-03

작업 대상은 `CODEX_FRAME_ATLAS_RECOVERY_20261203`이며 기준본, GitHub, 게시 사이트와 개인 데이터는 수정하지 않았다.

## 저장된 변경 파일

- `index.html` — `assets/photo-cover-http-repairs-20261203.js`를 한 번 연결했다. 장소·촬영사례 데이터 로딩 뒤, 지도/홈 렌더 함수 정의 전 위치에 둬 페이지 실행 시 보정 데이터가 적용된다.
- `assets/photo-cover-http-repairs-20261203.js` — 직접 이미지 응답과 기존 장소 출처 기록을 확인한 대표사진 5건을 선택 이미지로 지정했다. 원래 후보 기록은 보존했고 URL, 출처 페이지, JPEG MIME/시그니처, 장소 일치 및 권리 메모를 기록했다.
- `assets/actual-shoot-cases.js` — 기존 Layer 26 사례의 끊긴 사진 URL을 공식 Vogue 이미지로 교체했다. 출처 URL도 Vogue 원문으로 갱신했다. 기존 ShootCase ID `W2-SC-20261104-PLUSJUN-002`와 Place ID `fa3-new-138`은 유지했다.
- `IMAGE_HTTP_RESPONSE_AUDIT_20261203.json` — 기존 729 URL 응답 감사 결과를 보존했다.
- 진단 스크립트는 작업본 상위 폴더의 기존 위치에 보존했다: `image-inspect.cjs`, `image-response-audit.cjs`, `image-candidate-audit.cjs`, `image-targeted-probe.cjs`. HTML에는 연결하지 않았다.
- `FRAME_ATLAS_NON_REGRESSION_RULES.md` — 이번 작업에서 적용할 영구 회귀 방지 규칙을 저장했다.

## 이미지 응답 감사 및 변경

- 기존 감사 결과: URL 729개 중 이미지 바이트 응답 695개. 예외 34개는 HTTP 오류 11, MIME 불일치 2, 네트워크 오류 14, 시그니처 미확인 3, HTML 응답 3, 시간 초과 1이다. 네트워크 오류·시간 초과를 모두 원본 URL 오류로 단정하지 않는다.
- 대표사진 교체:
  - `fa3-new-036` 금호미술관 — [K-ArtNow 이미지](https://k-artnow.com/data/content/2026/09/3_7ef605fc8dba5425d6965fbd4c8fbe1f.jpg), [출처](https://k-artnow.com/posts.php?co_id=1789143208). HTTP 206, image/jpeg, JPEG 바이트.
  - `fa3-new-170` 명동예술극장 — [국립극단 좌석 이미지](https://www.ntck.or.kr/assets/images/information/seats/md/2%EC%B8%B5-3%EC%97%B4-24%EB%B2%88.jpg), [출처](https://www.ntck.or.kr/ko/information/seat). HTTP 206, image/jpeg, JPEG 바이트.
  - `fa3-new-183` 양구 박수근미술관 — [이미지](https://img2.daumcdn.net/thumb/R658x0.q70/?fname=https%3A%2F%2Ft1.daumcdn.net%2Fnews%2F202006%2F30%2Fkoreaherald%2F20200630101708532zwnt.jpg), [출처](https://v.daum.net/v/20200630101707448). HTTP 206, image/jpeg, JPEG 바이트.
  - `fa3-new-198` 거제 매미성 — [이미지](https://t1.daumcdn.net/news/202607/26/551753-slRgb6U/20260726205549994feai.jpg), [출처](https://v.daum.net/v/20260726205548236). HTTP 206, image/jpeg, JPEG 바이트.
  - `fa3-new-294` 아원고택·아원갤러리 — [이미지](https://cdn.living-sense.co.kr/news/photo/201701/20170113_2_bodyimg_33135.jpg), [출처](https://www.living-sense.co.kr/news/articleView.html?idxno=33135). HTTP 200, image/jpeg, JPEG 바이트.
- Layer 26 사례 이미지: [Vogue 원문 이미지](https://img.vogue.co.kr/vogue/2024/07/style_6698822fa8ba7-1120x1400.jpg), [Vogue 원문](https://www.vogue.co.kr/2024/07/24/%EB%AF%BC%EC%A7%80-%EC%A0%9C%EA%B2%8C%EB%8A%94-%EB%89%B4%EC%A7%84%EC%8A%A4%EB%A1%9C-%EC%84%A0%EB%B3%B4%EC%9D%B4%EB%8A%94-%EB%AA%A8%EB%93%A0-%EA%B2%83%EC%9D%B4-%EC%83%88%EB%A1%AD%EA%B2%8C-%EB%8A%90/). HTTP 206, image/jpeg, JPEG 바이트. 기존 사진 URL 복구이며 새 사례나 신규 개선 실적으로 세지 않는다. 이미지 재사용 권리는 별도 확인이 필요하다.

## ID 및 지도 상태

- 장소 카탈로그: 637개 및 고유 Place ID 637개가 기존 정적 확인에서 유지됐다.
- 촬영사례: 92건 및 고유 ShootCase ID 92개가 기존 정적 확인에서 유지됐다. 이번 사례 변경은 기존 ID의 이미지 URL/출처만 바꿨다.
- 제주: 현재 장소 데이터 25곳, 전국 지도 분포 데이터 25곳, 기존 좌표 원장 매칭 25/25로 확인됐다. 지도 집계의 권역 목록에 제주가 포함된다. 누락 데이터가 없어 지도 코드는 수정하지 않았다. 화면에서 실제 핀을 보는 브라우저 검증은 하지 않았다.
- 현대제철 당진제철소와 인천아시아드주경기장은 현재 637개 장소 마스터에서 일치하는 Place ID를 찾지 못했고 참고 레코드의 `placeIds`도 비어 있다. ID를 만들거나 유사 장소에 연결하지 않았다. 현대제철 참고사진은 기존 출처 URL로 보존했다. 인천아시아드 기존 URL은 HTML 응답으로 판정되어 검증된 대체 직접 이미지 URL이 없는 상태로 참고자료를 보존했다.
- 실제 Edge/iPhone 테스트, 앱 화면 렌더 확인, GitHub 게시·배포는 수행하지 않았다.

## 다음 계정 인계 — 미완료 작업

기존 수정본과 규칙 파일을 유지하고, 기준본 복사·초기화 없이 아래 순서로 이어간다.

1. **제주 지도 핀 실제 표시 확인 및 필요 시 최소 복구.** 현재 정적 상태는 제주 25개 Place ID와 좌표 25/25가 존재하고 지도 권역 집계에도 제주가 포함된다. 실제 화면의 핀 표시 여부는 브라우저에서 확인하지 않았다. 이 작업부터 확인하며 주소·좌표·핀을 새로 생성하지 않는다.
2. **남은 대표사진 미표시 약 10곳 수정.** 기존 감사에서 명백한 HTTP 오류/HTML과 네트워크 오류·시간 초과를 구별했다. 장소가 특정되고 새 이미지 응답까지 확인한 사진만 교체한다.
3. **촬영사례 이미지 미표시 개선.** 현재 92건과 기존 ID를 보존한다. URL이 없는 사례와 응답은 있으나 표시되지 않는 사례를 구분하고, 실제 촬영컷이 확인된 경우에만 연결한다.
4. **현대제철 당진제철소·인천아시아드주경기장 장소 연결.** 현재 마스터에서 정확한 Place ID를 찾지 못해 미연결 참고자료로 보존 중이다. 정확한 ID가 확인될 때만 연결하며 ID를 임의 발급하지 않는다.

이미 완료되어 반복하지 않을 조사: 작업본의 이미지 URL 729개 응답 감사(이미지 바이트 695, 예외 분류 34), 다섯 대표사진 대체 URL의 직접 JPEG 응답 확인, Layer 26 대체 이미지의 HTTP 206/image/jpeg/JPEG 바이트 확인. 위 감사 JSON과 이미지 보정 스크립트는 현재 작업본에 보존되어 있다. 전체 URL 재감사·새 이미지 광범위 검색은 먼저 하지 않는다.


## 후속 복구 작업 — 2026-12-03

### 지도
- index.html 전국 지도 정합성 검사의 대상에서 개인 추가 장소만 제외해 637개 번들 카탈로그를 기준으로 비교한다. 개인 장소는 렌더 대상에 남고 삭제·이동·통합하지 않는다. 기존 카탈로그와 분포의 ID 일치 검사 자체는 유지했다.
- Kakao 전국 초기 화면의 고정 중심/확대 대신 기존 대한민국 범위에 대해 공급자별 fitBounds를 사용한다. 제주 좌표와 주소, 캐시, 기존 핀·보류 기준은 변경하지 않았다.
- recovery-regression-20261203.cjs: 앱 스크립트와 지도 표시 경로에 대체 지도 엔진을 연결하는 자동 검사. Leaflet형 및 Kakao형 각각에서 제주 선택 시 25개 고유 Place ID, 전국 표시 시 25개 제주 ID를 확인했다. 임시 메모리 개인 장소 1건 추가 시에도 지도 검사를 통과했다. 실제 지도 타일, 진짜 지도 SDK의 화면 범위, Edge/iPhone은 검증하지 않았다. 전국 모의 렌더러에서는 636개 ID가 확인됐으며 fa3-030 개항장 일대는 기존 단일 시설 핀 보류 정책으로 빠진다. 637개 장소 목록이 모두 핀으로 나타난다는 뜻이 아니다.

### 이미지
- 기존 감사 결과에서 실패한 fa3-v1404-rpl-083 나인트리 판교 미팅룸: 해당 호텔의 미팅룸 I 공식 판매 페이지 연결 이미지, HTTP 200 image/jpeg 및 JPEG 바이트 확인. 원래 후보와 권리 상태 보존, 사용권 별도 확인. 이번 세션 실제 앱 디코딩 미검증.
- fa3-v1404-rpl-091 경주 HICO 회의실: 공식 회의실 페이지의 meeting_room_01.png. HTTP 200, 서버 MIME image/png이나 바이트는 JPEG/Exif로 불일치한다. 서버가 이미지 MIME을 제공하지만 이번 세션 실제 브라우저 디코딩은 미검증이며 기존 후보 유지, 이용권 미확인. 응답 상태와 불일치 사실을 보정 스크립트에 기록했다.
- 12월 2일 image-fixes-01 체크포인트에 이미 적용·Edge 디코딩 확인되었으나 현재 작업본에 누락된 장소 참고사진 수정을 복원했다. AESPA Dirty Work 현대제철 사례의 장소 참고사진은 snmnews 기사 사진으로 복원, r03-kto-06의 확인되지 않은 실패 참고사진은 표시 목록에서 제외하고 URL·자산을 previousPlaceImageEvidence에 보존, r03-kto-12의 인천아시아드 참고사진을 인천시설공단 사진으로 복원. 첫 번째 화성 참고사진과 실제 촬영 이미지 필드는 보존했다. 이전 체크포인트의 Edge 검증은 당시 결과이며 이번 세션의 화면 검증이 아니다.
- 인천아시아드 참고 JS/JSON의 대표사진도 같은 공식 사진으로 맞추고 기존 HTML 응답 URL과 출처를 previousReferenceImageEvidence로 보존했다. 참고사진 목록 중복 제거는 자산 ID뿐 아니라 URL도 고려하도록 수정했다. 위 자료는 촬영컷이 아니다. Layer 26은 다시 교체하거나 신규 실적으로 계산하지 않았다.
- 현대제철과 인천아시아드는 정확히 일치하는 기존 Place ID가 없다는 인계 결과를 유지해 placeIds=[]로 남겼다. 새 ID는 만들지 않았다. 두 참고사진은 장소 마스터 연결 완료가 아닌 사례/참고 레코드의 사진 복원이다.
- 미완료: 감사의 나머지 실패 대표사진, URL 없는 실제 촬영컷 및 장소 불일치 여부의 개별 검증은 완료하지 못했다. 729건 전체 검사는 재실행하지 않았다. 새 사진의 이용 권리는 별도 확인해야 한다.

### 실행 및 검증 제한
- RUN_FRAME_ATLAS_EDGE.cmd는 Node 실행 가능 여부와 .cmd 래퍼를 처리하고 node --preserve-symlinks-main으로 기존 서버를 시작한다. local-preview-server.js는 임의 포트 바인딩 후 동일 서버에서 HEAD 자체 점검을 통과한 실제 URL을 출력한 다음 Edge를 연다. --no-open은 자동검사용이다. 서버는 루프백만 바인딩하며 개인 데이터는 변경하지 않는다.
- 샌드박스에서 서버 자체 점검은 HTTP 200을 확인했다 (포트는 실행마다 바뀜). 그러나 브라우저에서 그 실제 URL 접근은 ERR_CONNECTION_TIMED_OUT, CMD 자체 실행은 작업 경로 접근 거부로 끝났다. 따라서 실제 Edge 화면·CMD 전체 실행 성공은 미확인이다. Node 서버 자체는 실행되었으며 접근 제한은 이 테스트 환경에서 관측된 현상이다.
- 정적 검사: 장소/고유 ID 637/637, 촬영사례/고유 ID 92/92, 제주 좌표 원장 25/25; 실제 촬영 이미지와 장소 연결 필드 변경 없음, 두 미등록 장소에 새 ID 없음. JS 구문 및 참조 JS/JSON 동기화 확인. 검사용 모의 DOM 초기 화면은 완전한 브라우저가 아니며 초기화 경고가 발생하므로 홈 화면 검증으로 간주하지 않는다.
- 변경 전 SHA-256은 RECOVERY_CHECKPOINTS_20261203.txt에 기록했다. 기준본, GitHub, 공개 배포는 수정하지 않았다.


## 이미지 인계 후속 — 2026-12-03

- `fa3-v1369-in-002` 거제식물원 정글돔: 기존 감사의 404 대표사진 대신 한국관광공사 사진 `https://tong.visitkorea.or.kr/cms/resource/16/3521016_image2_1.jpg`를 연결. 출처 `https://www.nculture.org/cul/localCultureDetail.do?contentType=G&targetId=2648073`. 2026-12-03 HTTP 200, image/jpg, JPEG 바이트 및 외관 육안 확인. 기존 후보 보존. 재사용 권리 별도 확인. 앱 화면 디코딩은 미검증.
- `fa3-new-043` 세빛섬: 기존 감사의 403 사진 대신 서울연구원 야경 사진 `https://data.si.re.kr/sites/default/files/photos/05O05207Ea8000.jpg` 연결. [원문](https://data.si.re.kr/photo/05O05207Ea8000), HTTP 200 image/jpeg 및 JPEG 바이트, 야경 육안 확인. 원문에 공공누리 1유형·CC BY 명시, 출처표시 및 세부 이용조건 확인 필요. 기존 후보 보존, 앱 화면 디코딩 미검증.

- 검사: 보정 스크립트 구문 및 두 Place ID 적용 확인, 기존 후보 보존 모의 확인, 촬영사례 92건/고유 ID 92개 확인. 이번 세션에는 촬영사례 파일, 장소 관계, 지도·좌표 파일을 수정하지 않았다. 실제 앱 이미지 디코딩은 검증하지 않았다.
- [차단] `FRAME_ATLAS_IMAGE_RESEARCH_HANDOFF_20261203.md` 첨부 파일이 전달된 파일 목록과 작업공간에서 확인되지 않아 TWICE/IU 및 NCT 127·NewJeans·aespa의 지정 후보를 식별할 수 없었다. 실제 촬영컷 여부를 확인하지 못한 사진은 연결하지 않았다. 인계 자료를 받은 뒤 계속한다.

## 이미지 인계 후보 적용
- TWICE `b02-twice-like-ooh-ahh-yongma-land`: NOL 기사에 공식 MV 원본과 용마랜드 회전목마 장면으로 기재된 이미지 추가. HTTP 200 image/png, PNG 시그니처 및 이미지 육안 확인. 기존 Place ID와 장소 참고사진 유지, 이미지 이용권 미확인, 앱 표시 미검증. 출처 및 원작 링크는 사례 자산에 기록.
- IU `r03-kto-02`: 경향신문의 카카오M 제공 2014 꽃갈피 티저 이미지를 동일 작품 참고 후보로 연결. HTTP 200 image/jpeg, JPEG/Exif 확인. 이 이미지의 대오서점 촬영 여부는 기사에서 특정하지 않아 장소 미확인으로 표기하고 실제 장소 촬영컷에 넣지 않음. 사용권 미확인, 기존 이미지와 장소 관계 유지, 앱 표시 미검증.
- 사례 렌더러의 참고 이미지 안내를 조정해 실제 앨범 티저라도 해당 장소 촬영 여부가 미확인인 경우 잘못 장소 촬영컷으로 단정하지 않도록 표기. JS 구문 검사 완료.
- 검증: 촬영사례 92/고유 ID 92, 모든 기존 placeId·placeIds 보존, 변경 사례 TWICE/IU 2건뿐, 수정 JS 구문 검사 통과. 이 세션에서 지도·제주 좌표·장소 마스터·개인 데이터는 변경하지 않음. 실제 앱 렌더는 미검증.
- 미적용: NCT 127 후보 서버 네트워크 실패, NewJeans 학교 후보 사진의 원문/학교 일치 미확인, PSY 후보 인증서 오류, aespa 정천 후보 이미지와 해당 지점의 일치 미확인. Thirsty 및 Hot Sauce 인계문상 장면 대응·합성 여부 불명, Dcard 원본·권리 미확인. 실패나 불확실성을 장소/촬영 일치로 임의 승격하지 않음. 기존 전체 URL 감사를 재실행하지 않음.


## ChatGPT 직접 이미지 연결 보완 — 2026-12-03

사용자가 제공한 `CODEX_FRAME_ATLAS_RECOVERY_20261203.zip` 작업본을 별도 작업 사본에서 직접 수정했다. 원본 ZIP과 사용자의 PC 원본 폴더는 변경하지 않았다. 수정 전 대상 파일은 `checkpoints/chatgpt-image-pass-20261203/`에 보존했다.

### 장소 대표사진 대체 후보 9개 추가
`assets/image-library.js`의 해당 Place ID에 `PLACE_REFERENCE_IMAGE` 후보를 추가했다. 기존 대표사진 URL/이미지 후보는 삭제하지 않았고, 신규 후보는 실제 이미지 표시 성공이나 이용권 확인 전 상태로 기록했다.

- `fa3-044` 청주 문화제조창 — Fotoglab 문화제조창C 외관
- `fa3-new-046` 국립중앙박물관 — TravelBubu 외관 참고사진
- `fa3-new-087` 광주 전일빌딩245 — KBC 외관 사진
- `fa3-new-124` 제천 의림지·제림 — 동아일보 의림지 야간 분수·수변 조명 사진
- `fa3-new-213` 국립대한민국임시정부기념관 — Korea.net 본관 외관
- `fa3-new-235` 서울시청 하늘광장 전망대 — 한국관광공사 Sky Observatory 전경
- `fa3-v1364-in-004` 국립새만금간척박물관 — 박물관 공식 사이트의 시설/전시 사진 후보
- `fa3-v1368-out-005` 진도 운림산방 — 한국관광공사 공식 장소 사진
- `fa3-v1369-in-003` 국립태권도원 — 태권도원 전경 사진

참고: 위 9개 Place ID에 후보를 추가했다. 모두 기존 637개 장소 안의 기존 ID이며 신규 Place ID는 만들지 않았다. 신규 URL의 HTTP 상태/MIME/브라우저 디코딩은 이 수정에서 직접 검사하지 않았으므로 `NOT_VERIFIED_IN_CURRENT_SESSION` 및 `rights: unknown`으로 기록했다. 기존 URL을 대체/삭제하지 않고 대체 후보로 추가해 실패 시 fallback이 사용할 수 있게 했다.

### 촬영사례 이미지 연결 4개 자산 추가
`assets/actual-shoot-cases.js`의 기존 사례 안에 이미지를 추가했다. 사례 수·ID·기존 `placeId`/`placeIds` 관계는 변경하지 않았다.

- `r03-kto-06` NCT 127 — Regular / 짱오락실 구리돌다리점: Musecat 상세 페이지에 연결된 해당 지점 사진 1건을 `PLACE_REFERENCE_IMAGE`로 추가. 매장 참고사진이며 실제 MV 컷이 아니다.
- `r03-kto-19` NCT 127 — Fact Check / 공촌4교: 매체의 MV 공개 프로모션 이미지 1건을 `MUSIC_VIDEO_PROMOTIONAL_STILL`로 추가. 한국관광공사는 작품-장소 관계를 공촌4교로 안내하지만, 개별 이미지 배경이 실제 공촌4교인지 별도 검증되지 않아 그 한계를 자산 메모에 기록했다.
- `chrome-r01-kto-armageddon-jeongcheon-underpass` aespa — Armageddon / 정천 지하보도: 뮤직비디오 프로모션 스틸 후보 1건과 지하보도 장소 참고사진 1건을 각기 다른 유형으로 추가. 장소 참고사진은 실제 촬영컷으로 표시하지 않는다. 개별 프로모션 스틸의 터널이 정천 지하보도와 동일한지 프레임 대조는 미완료다.
- `chrome-r01-kto-gwangmyeong-cave-light-space` Red Velvet IRENE & SEULGI — Naughty / 광명동굴: 경기일보 기사에서 캡션과 본문에 장소·작품이 함께 특정된 이미지 1건을 `MUSIC_VIDEO_PROMOTIONAL_STILL`로 추가. 경기일보는 무단 전재·복사·배포를 금지하므로 재사용 허가 확인 전 로컬 복제·재배포·상업 이용을 해서는 안 된다는 권리 메모를 기록했다.

### 검증 범위 및 제한
- JSON 파싱 기준 장소 637개/고유 ID 637개, 촬영사례 92건/고유 ID 92개를 유지하는 변경 방식이다. 사례의 기존 `placeId` 및 `placeIds`는 수정하지 않았다.
- `assets/image-library.js`와 `assets/actual-shoot-cases.js`에 직접 후보 연결을 저장했다.
- 신규 이미지 URL들의 HTTP/MIME/바이너리 서명은 미검증이며, 실제 앱·Edge에서 렌더링됐다고 주장하지 않는다.
- TWICE 용마랜드와 IU 대오서점 기존 연결, 지도·제주 좌표, 기준본, GitHub, 배포 사이트는 수정하지 않았다.
