# FRAME ATLAS — ChatGPT 직접 이미지 보완 기록
작성일: 2026-12-03

## 수정 대상 작업본
`CODEX_FRAME_ATLAS_RECOVERY_20261203`에서 사용자가 첨부한 ZIP을 별도 working copy로 풀고 수정했다. 원본 ZIP은 변경하지 않았다.

## 장소 대표사진 대체 후보
모든 사진은 장소 자체 참고사진이다. 촬영사례의 실제 MV 촬영컷으로 사용하지 않는다.

| Place ID | 장소 | 후보 출처 | 표시 상태 |
|---|---|---|---|
| fa3-044 | 청주 문화제조창 | [Fotoglab](https://fotoglab.com/architectures/?bmode=view&idx=5469548) | 대체 후보 |
| fa3-new-046 | 국립중앙박물관 | [TravelBubu](https://www.travelbubu.com/spots/national-museum-of-korea/) | 대체 후보 |
| fa3-new-087 | 광주 전일빌딩245 | [KBC](https://news.ikbc.co.kr/%EC%A7%80%EC%97%AD/article/view/kbc202501220009) | 대체 후보 |
| fa3-new-124 | 제천 의림지·제림 | [동아일보](https://www.donga.com/news/Society/article/all/20250420/131450987/1) | 대체 후보 |
| fa3-new-213 | 국립대한민국임시정부기념관 | [Korea.net](https://www.korea.net/NewsFocus/FoodTravel/view?articleId=256775) | 대체 후보 |
| fa3-new-235 | 서울시청 하늘광장 전망대 | [한국관광공사](https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=177&vcontsId=1592469) | 대체 후보 |
| fa3-v1364-in-004 | 국립새만금간척박물관 | [박물관 공식 홈페이지](https://www.nsrm.or.kr/main/?menu=121) | 대체 후보 |
| fa3-v1368-out-005 | 진도 운림산방 | [한국관광공사](https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=104739) | 대체 후보 |
| fa3-v1369-in-003 | 국립태권도원 | [파이낸셜뉴스](https://www.fnnews.com/news/202501211005373228) | 대체 후보 |

직접 image URL은 `assets/image-library.js`에 저장했다. 새 URL의 실제 HTTP/MIME 및 브라우저 디코딩은 검사하지 않았다. 출처가 확인된 후보이지만 권리는 별도 확인이 필요하다. 특히 언론사·민간 사이트 이미지의 권리 상태는 `unknown`으로 저장했다.

## 촬영사례 이미지 자료
- `r03-kto-06` 짱오락실 구리돌다리점 — Musecat 장소 사진을 `PLACE_REFERENCE_IMAGE`로 연결. 실제 NCT 127 MV 촬영컷이 아님.
- `r03-kto-19` 공촌4교 — NCT 127 Fact Check 관련 매체 이미지를 `MUSIC_VIDEO_PROMOTIONAL_STILL`로 연결. 정확한 브리지 프레임 일치는 미확인.
- `chrome-r01-kto-armageddon-jeongcheon-underpass` — aespa Armageddon 프로모션 스틸 후보와 정천 지하보도 참고사진을 구분 연결. 프로모션 스틸이 실제 정천 지하보도에서 찍힌 개별 프레임인지는 미확인.
- `chrome-r01-kto-gwangmyeong-cave-light-space` — 경기일보 기사 캡션/본문이 Red Velvet IRENE & SEULGI Naughty + 광명동굴을 함께 특정하는 이미지를 프로모션 스틸로 연결. 기사 저작권 고지상 무단 복제·재배포 금지이며, 사용 허가 전 로컬 복제/재배포하지 말 것.

기존 TWICE 용마랜드 / IU 대오서점 연결은 변경하지 않았다.

## 무결성 원칙
- 장소 637개/Place ID 637개 보존
- 촬영사례 92건/ShootCase ID 92개 보존
- 기존 사례 `placeId`/`placeIds`를 변경하지 않음
- 지도, 제주 좌표, 개인 데이터 및 기본본/GitHub 변경 없음
- 신규 이미지 후보 HTTP/MIME 및 Edge 화면 표시는 미검증. `NOT_VERIFIED_IN_CURRENT_SESSION`으로 기록
