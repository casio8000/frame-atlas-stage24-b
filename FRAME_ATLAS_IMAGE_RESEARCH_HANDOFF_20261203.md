# FRAME ATLAS 이미지 출처 조사 인계 — 2026-12-03

대상: `CODEX_FRAME_ATLAS_RECOVERY_20261203`
목표: 장소 대표사진 미표시와 실제 촬영사례 페이지의 이미지 미확보 항목을 보완한다.

## 사용 원칙
- 실제 촬영 장면, 앨범/화보 촬영 이미지, 현재 장소 참고사진을 서로 다른 타입으로 기록한다.
- URL이 있다는 이유만으로 표시 성공으로 판단하지 않는다. HTTP 상태, MIME, 파일 시그니처, 실제 이미지 로딩 여부를 분리한다.
- 저작권/재사용 권한은 URL이 공개되어 있다는 이유만으로 확보된 것으로 간주하지 않는다. 불명확한 이미지는 후보/검토 보류로 기록한다.
- 기존 Place ID 및 ShootCase ID를 그대로 사용한다. 새 ID를 만들지 않는다.
- 이미 조사된 729개 URL 전체 검사는 반복하지 않는다. 아래 소스 및 기존 감사 결과에서 필요한 항목만 처리한다.

## A. 실제 촬영 이미지 후보 — 출처와 장소 연결 근거가 비교적 강한 항목

### 1) TWICE — Like OOH-AHH — Yongma Land
- 기존 사례 키: `b02-twice-like-ooh-ahh-yongma-land`
- 장소/촬영 근거: NOL World 가이드가 Like OOH-AHH의 회전목마 장면 촬영지를 Yongma Land로 명시하고 주소까지 제공한다.
- 사례 이미지 후보(URL):
  `https://media.triple.guide/triple-cms/c_limit,f_auto,h_2048,w_2048/8cac2163-9041-42e9-a788-1c9f3823ca7a.png`
- 원문: `https://world.nol.com/en/content/articles/6036d976-a7be-4ed6-8adc-8de0292403fb`
- 타입: 실제 MV 장면 이미지 후보. 원문 내 carousel scene과 연결되는 이미지로 확인됨.
- 주의: NOL/Triple 계열 콘텐츠의 저작권/재사용 권한은 별도 확인. 이미지 URL HTTP/MIME는 작업본의 기존 검사 방식으로 별도 확인.

### 2) IU — A Flower Bookmark — Daeo Bookstore
- 기존 사례 키: `r03-kto-02`
- 장소/촬영 근거: 한국관광공사 K-pop MV 촬영지 가이드 검색 결과가 Daeo Bookstore의 IU A Flower Bookmark 앨범 커버 촬영을 명시한다.
- 사진 후보(URL):
  `https://img.khan.co.kr/news/2020/10/16/2020101601001687000138343.jpg`
- 원문 검색 결과/기사: `https://www.khan.co.kr/article/202010161709001`
- 공식 장소 근거: 한국관광공사 K-pop 가이드 검색 결과 `FOLLOWING FOOTSTEPS OF K-POP MV`, Daeo Bookstore 항목.
- 타입: 앨범/화보 실제 촬영 이미지 후보. 장소·촬영 프로젝트 연관성이 있는 이미지로 확인되었으나 재사용 권한은 미확인.
- 주의: 사진 파일의 HTTP/MIME와 원문 기사 이미지의 정확한 촬영작품/위치 연결을 최종 확인한 뒤 사용.

## B. 공식 촬영지 근거 확보 — 사진은 장소 참고 또는 후보로만 분류

### 3) NCT 127 — Regular (Korean Version) — Zzang Games Guri Doldari
- 기존 사례 키: `r03-kto-06`
- 한국관광공사 가이드 검색 결과: 짱오락실 구리돌다리점의 인형뽑기 장면이 MV에 나온다고 설명하고 주소를 제공.
- 공식 가이드 결과: `https://english1.visitkorea.or.kr/e_book/access/ecatalogt.jsp?Dir=932&callmode=normal&catimage=&eclang=ko&start=24&um=s`
- 현재 장소 참고사진 후보(실제 MV 스틸 아님):
  - `https://db.muse.cat/api/files/j0i2rhjrf3g2lnz/cn4thwxgzq5112j/1geOibOXn3T_c9Pd3hU1aT.jpeg?thumb=0x420`
  - `https://db.muse.cat/api/files/j0i2rhjrf3g2lnz/cn4thwxgzq5112j/2qKWeIgtGCg_XxD19iQ7tv.jpeg?thumb=0x420`
  - `https://db.muse.cat/api/files/j0i2rhjrf3g2lnz/cn4thwxgzq5112j/3YpjOhUcD9U_Q6wDbLgWnm.jpeg?thumb=0x420`
- 장소 원문: `https://muse.cat/en/arcade/llrgh7vin4d8zx5`
- 타입: 장소 참고사진만 가능. 실제 MV 스틸로 표시하지 말 것.

### 4) NewJeans — Ditto — Gyeseong Middle School / Dongsan Cheongna Hill
- 기존 사례 키: `b02-newjeans-ditto-gyeseong-middle-school` 및 `b02-newjeans-ditto-dongsan-cheongna-hill`
- 공식 촬영지 근거: 한국관광공사 안내가 학교 장면을 Gyeseong Middle School에서 촬영했다고 명시하며, Dongsan Cheongna Hill 주변을 공개 방문 동선으로 설명.
- 공식 원문: `https://english.visitkorea.or.kr/svc/whereToGo/hdrdslt/hdrdsltView.do?crsSn=399228&menuSn=217`
- 장소 참고사진 후보: `https://ak-d.tripcdn.com/images/1mi5l224x8u0xvfkwD356.jpg?proc=source%2Ftrip`
- 실제 MV 스틸 후보(사용 보류): `https://megapx-assets.dcard.tw/images/bf3560d8-c9d7-4edf-a32c-7e0c43275c02/orig.png`
- 타입: Trip.com 사진은 학교 건물 참고사진. Dcard 사진은 MV 장면처럼 보이나 제3자 재게시 이미지이므로 권리/원본 확인 전 앱에 연결하지 말 것.

### 5) PSY — Gentleman — Seoul Metropolitan Library
- 기존 사례 키: `seoul-library-psy-gentleman-2013`
- 공식 장소/장면 근거: 서울관광재단(Visit Seoul) 페이지가 Gentleman의 ‘arrogant dance’ 장면을 서울도서관 계단 및 책장 벽에서 촬영했다고 설명.
- 원문: `https://english.visitseoul.net/hallyu/The-Seoul-Locations-of-the-K-Pop-Music-Videos/20290`
- 현재 장소 참고사진 후보:
  `https://www.seoulkoreatour.net/wp-content/uploads/2017/07/8973_Seoul-Metropolitan-Library-2.jpg`
- 타입: 서울도서관 내부/계단 참고사진. 실제 PSY MV 프레임은 별도 확보 전까지 실제 촬영컷으로 표기하지 말 것.

### 6) aespa — Armageddon — Jeongcheon Pedestrian and Vehicle Underpass
- 기존 사례 키: `chrome-r01-kto-armageddon-jeongcheon-underpass`
- 공식 촬영지 근거: 한국관광공사 K-pop MV 가이드 검색 결과가 수원 화서동의 Jeongcheon Pedestrian and Vehicle Underpass를 Armageddon 단체 군무 장면 촬영지로 명시.
- 공식 가이드 결과: `https://english1.visitkorea.or.kr/e_book/access/ecatalogt.jsp?Dir=932&callmode=normal&catimage=&eclang=ko&start=26&um=s`
- 실제 MV 프레임 후보(URL):
  `https://cms.disway.id/uploads/d3b0ba54de64c23dd844fa86bb18067b.png`
- 원문 기사: `https://harian.disway.id/read/788025/keren-abis-aespa-rilis-mv-armageddon-dengan-konsep-dark-dan-powerful`
- 타입: 실제 MV 장면 후보. 해당 이미지의 터널이 정천 지하보도와 동일한 장면인지 시각 대조 후 사용. 대조 전에는 후보/검토 보류.

### 7) aespa — Thirsty — Mermaid’s Recipe
- 기존 사례 키: `r03-kto-07`
- 장소 근거: 한국관광공사 가이드가 Mermaid’s Recipe를 Thirsty 촬영지로 기록. reCree 안내도 경기도 광주시 Mermaid Recipe 카페를 MV 촬영지로 소개.
- 원문: `https://recree.io/posts/kpop-aespa-thirsty-mv-filming-location-cafe-mermaid-recipe-gwangju-recree`
- MV 장면 콜라주 후보(장면-장소 대응은 미확인):
  `https://www.wowkeren.com/display/images/photo/2023/05/09/00479273s3.jpg`
- 타입: MV 스틸 후보이나 각 프레임이 Mermaid’s Recipe에서 촬영됐는지 확인되지 않음. 장소 카드나 실제 사례 이미지로 바로 연결하지 말고 대조 후 판단.

### 8) NCT DREAM — Hot Sauce — Camp Greaves
- 기존 사례 키: `r03-kto-05`
- 장소 근거: 한국관광공사 및 별도 K-pop 앨범 커버 위치 안내가 Camp Greaves를 Hot Sauce 앨범 사진 촬영 장소로 기록.
- 장소 안내: `https://dealseoul.com/k-wave/album-cover-location`
- KTO 자료 검색 결과: `https://english1.visitkorea.or.kr/e_book/access/ecatalogt.jsp?Dir=873&callmode=normal&catimage=&eclang=ko&start=50&um=s`
- 사진 후보(합성/홍보 콜라주일 가능성 있음):
  `https://res.klook.com/images/fl_lossy.progressive%2Cq_65/c_crop%2Cx_0%2Cy_899%2Ch_899%2Cw_1612/activities/rafshzu1rpnx3wk7oien/%E9%9F%93%E5%9B%BD%E9%9D%9E%E6%AD%A6%E8%A3%85%E5%9C%B0%E5%B8%AF%EF%BC%88DMZ%EF%BC%89%E3%83%89%E3%83%A9%E3%83%9E%E3%83%AD%E3%82%B1%E5%9C%B01%E6%97%A5%E3%83%84%E3%82%A2%E3%83%BC.jpg`
- 타입: 후보 검토 보류. 사진 안에 밴드 이미지가 포함된 홍보 합성물인지 확인하고, 원본 앨범 사진으로 오인해 사용하지 말 것.

## C. 현재 장소 대표사진 미표시 약 10곳

이번 대화에 미표시 10개 장소의 정확한 장소명/Place ID 목록은 제공되지 않았으므로 임의 추정하지 않는다. 작업본의 이전 34개 실패 감사 결과와 가장 최근 Edge에서 사용자가 지적한 항목을 대조해 대상 10곳을 확정한다. 전체 729 URL 재검사는 반복하지 않는다.

## 작업자에게 주는 적용 지시
1. 기존 작업본만 수정한다. 기준본/GitHub/배포본은 변경하지 않는다.
2. 현재 로컬 데이터와 기존 실패 감사 결과를 사용해 장소 대표사진 실패 항목을 특정한다.
3. 위 A 항목 중 출처 및 실제 장면이 확인된 TWICE/Yongma Land, IU/Daeo Bookstore 후보부터 기존 ShootCase ID에 연결을 검토한다.
4. B 항목은 장소 참고사진과 실제 촬영컷의 유형을 구분해 기록한다. 매칭/권리 미확인 사진을 실제 촬영컷으로 단정하지 않는다.
5. 수정은 건별 즉시 저장한다. 기존 637개 Place ID, 92개 ShootCase ID, 제주 지도 25개 기존 데이터를 변경하지 않는다.
6. 매 수정 후 관련 JS 구문 검사만 수행한다. 전체 URL 재검사/전체 데이터 재구축은 하지 않는다.
7. 실제 브라우저 표시를 검증하지 않았다면 성공으로 보고하지 않는다.
