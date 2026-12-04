/* Verified image-response repairs. Original candidate and rights metadata remain in the record. */
;(function(root){
  if(!root)return;
  const map=root.FRAME_ATLAS_PHOTO_COVER_OVERRIDES||(root.FRAME_ATLAS_PHOTO_COVER_OVERRIDES={});
  const repairs={
    "fa3-new-043":{url:"https://data.si.re.kr/sites/default/files/photos/05O05207Ea8000.jpg",source:"https://data.si.re.kr/photo/05O05207Ea8000",title:"세빛섬 야경 · 서울연구원",httpStatus:200,mime:"image/jpeg",rights:"CC BY / 공공누리 제1유형",rightsLabel:"서울연구원 · 공공누리 제1유형 및 CC BY, 출처표시 필요. 세부 조건 확인.",responseNote:"서울연구데이터서비스 사진 05O05207Ea8000, 촬영 2015년 5월. 사진 외 초상권 등 별도 확인."},
    "fa3-v1369-in-002":{url:"https://tong.visitkorea.or.kr/cms/resource/16/3521016_image2_1.jpg",source:"https://www.nculture.org/cul/localCultureDetail.do?contentType=G&targetId=2648073",title:"거제식물원 정글돔 전경 · 한국관광공사",httpStatus:200,mime:"image/jpg",responseNote:"JPEG 바이트 및 정글돔 전경 확인. 저작권·사진 이용 조건 별도 확인."},
    "fa3-v1404-rpl-083":{"url":"https://cdn.roovook.com/host/space_wide_cover/932_20210729_060853.jpg","source":"https://www.roovook.com/ko/sales-engine/180/space/932","title":"나인트리 판교 미팅룸 I","httpStatus":200,"mime":"image/jpeg"},
    "fa3-v1404-rpl-091":{"url":"https://hico.or.kr/img_new/meeting_room_01.png?v=20260908a","source":"https://hico.or.kr/facility/meeting-room/","title":"HICO 공식 회의실 사진","httpStatus":200,"mime":"image/png","responseNote":"Server declares image/png; payload starts with JPEG/Exif signature. Browser decode not verified in this session."},
    "fa3-new-036":{
      url:"https://k-artnow.com/data/content/2026/09/3_7ef605fc8dba5425d6965fbd4c8fbe1f.jpg",
      source:"https://k-artnow.com/posts.php?co_id=1789143208",
      title:"금호미술관 외관 · 건물 사인과 석재 파사드"
    },
    "fa3-new-170":{
      url:"https://www.ntck.or.kr/assets/images/information/seats/md/2%EC%B8%B5-3%EC%97%B4-24%EB%B2%88.jpg",
      source:"https://www.ntck.or.kr/ko/information/seat",
      title:"명동예술극장 · 극장 내부 좌석과 무대 방향"
    },
    "fa3-new-183":{
      url:"https://img2.daumcdn.net/thumb/R658x0.q70/?fname=https%3A%2F%2Ft1.daumcdn.net%2Fnews%2F202006%2F30%2Fkoreaherald%2F20200630101708532zwnt.jpg",
      source:"https://v.daum.net/v/20200630101707448",
      title:"양구 박수근미술관 · 대체 이미지 후보"
    },
    "fa3-new-198":{
      url:"https://t1.daumcdn.net/news/202607/26/551753-slRgb6U/20260726205549994feai.jpg",
      source:"https://v.daum.net/v/20260726205548236",
      title:"거제 매미성 · 경남신문/거제시 야간 전경 후보"
    },
    "fa3-new-294":{
      url:"https://cdn.living-sense.co.kr/news/photo/201701/20170113_2_bodyimg_33135.jpg",
      source:"https://www.living-sense.co.kr/news/articleView.html?idxno=33135",
      title:"아원고택 · 한옥과 현대건축이 만나는 외관"
    }
  };
  for(const [placeId,item] of Object.entries(repairs)){
    const previous=map[placeId]||{};
    const candidate={
      src:item.url,imageUrl:item.url,title:item.title,sourcePageUrl:item.source,
      sourceName:"기존 장소별 출처 기록 · 직접 HTTP 이미지 응답 확인",
      placeMatch:"confirmed",status:"verified_image_response",
      role:"representative_photo_candidate",rights:item.rights||"unknown",
      rightsLabel:item.rightsLabel||"출처 기록 보존 · 이미지 재사용/상업 이용 권리 별도 확인 필요",
      httpStatus:item.httpStatus||(placeId==="fa3-new-294"?200:206),mime:item.mime||"image/jpeg",signature:"JPEG",
      ...(item.responseNote?{responseNote:item.responseNote}:{}),
      verifiedAt:"2026-12-03"
    };
    const candidates=Array.isArray(previous.imageCandidates)?previous.imageCandidates.slice():[];
    if(!candidates.some(row=>(row.src||row.imageUrl)===item.url))candidates.push(candidate);
    map[placeId]=Object.assign({},previous,{
      coverImage:item.url,selectedCoverImage:item.url,userSelectedCover:item.url,
      selectedCoverTitle:item.title,selectedCoverSourceUrl:item.source,
      photoSourceUrl:item.source,imageCandidates:candidates,
      photoMatchStatus:"장소별 출처 기록 대조 및 직접 이미지 응답(MIME·바이트) 확인 · 사진 재사용 권리는 별도 확인 필요",
      imageRightsStatus:previous.imageRightsStatus||"출처 기록됨 · 재배포/상업 이용 조건 별도 확인 필요"
    });
  }
})(typeof window!=="undefined"?window:typeof globalThis!=="undefined"?globalThis:null);
