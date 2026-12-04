/* Restores the verified MMCA Seoul representative image from the 2026-12-02 photo repair. */
(function (root) {
  'use strict';
  if (!root) return;

  var placeId = 'fa3-012';
  var imageUrl = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/MMCA_Seoul.jpg/960px-MMCA_Seoul.jpg';
  var sourceUrl = 'https://commons.wikimedia.org/wiki/File:MMCA_Seoul.jpg';
  var licenseUrl = 'https://creativecommons.org/licenses/by/4.0/';
  var library = root.FRAME_ATLAS_IMAGE_LIBRARY || (root.FRAME_ATLAS_IMAGE_LIBRARY = {});
  var entry = library[placeId] || (library[placeId] = { candidates: [], storage: 'external-url' });

  entry.cover = {
    src: imageUrl,
    imageUrl: imageUrl,
    title: '국립현대미술관 서울관 전경',
    sourcePageUrl: sourceUrl,
    sourceName: '서울연구원 / Wikimedia Commons',
    author: '서울연구원',
    attributionText: '서울연구원, 「MMCA Seoul.jpg」, Wikimedia Commons, CC BY 4.0',
    rights: 'CC BY 4.0',
    rightsUrl: licenseUrl,
    rightsLabel: 'CC BY 4.0 · 서울연구원 표기와 출처·라이선스 링크 필요',
    placeMatch: 'confirmed',
    role: 'selected_cover'
  };

  var overrides = root.FRAME_ATLAS_PHOTO_COVER_OVERRIDES || (root.FRAME_ATLAS_PHOTO_COVER_OVERRIDES = {});
  overrides[placeId] = Object.assign({}, overrides[placeId] || {}, {
    photoSourceUrl: sourceUrl,
    photoMatchEvidence: sourceUrl,
    photoRightsStatus: 'CC BY 4.0',
    photoRightsLabel: '서울연구원 표기와 Wikimedia Commons 출처·라이선스 링크 필요',
    photoMatchStatus: '국립현대미술관 서울관 전경 확인 · CC BY 4.0',
    photoHold: false
  });
})(window);
