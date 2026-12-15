/**
 * 교회 찾기 페이지의 교회 목록. 지도 마커와 아래 카드가 모두 이 목록에서 나온다.
 * 좌표와 주소는 카카오맵 장소 정보에서 가져왔다.
 */

export type Campus = {
  /** 캠퍼스가 하나뿐인 교회는 비워 둔다 (카드에 교회 이름만 보인다). */
  name?: string;
  address: string;
  lat: number;
  lng: number;
};

export type Church = {
  name: string;
  homepage: `https://${string}`;
  campuses: Campus[];
};

export const churches: Church[] = [
  {
    name: "시광교회",
    homepage: "https://seetheglory.or.kr/",
    campuses: [
      {
        name: "신촌 캠퍼스",
        address: "서울 마포구 신촌로16길 30 4층",
        lat: 37.5544148008909,
        lng: 126.934261335891,
      },
      {
        // 감리교신학대학교 웨슬리채플관 (카카오맵 장소 13158388)
        name: "서대문 캠퍼스",
        address: "서울 서대문구 독립문로 56",
        lat: 37.56778428189264,
        lng: 126.96262399511103,
      },
    ],
  },
  {
    name: "시선교회",
    homepage: "https://seesunchurch.or.kr/",
    campuses: [
      {
        // 카카오맵 장소 977428404
        address: "경기 안양시 만안구 병목안로 6 백우현진빌딩 4층",
        lat: 37.399706678053796,
        lng: 126.91951082559193,
      },
    ],
  },
];

/** 지도 마커와 길찾기에 쓰는 이름: "시광교회 신촌 캠퍼스", "시선교회" */
export const campusTitle = (church: Church, campus: Campus) =>
  campus.name ? `${church.name} ${campus.name}` : church.name;

export const churchMarkers = churches.flatMap((church) =>
  church.campuses.map((campus) => ({
    title: campusTitle(church, campus),
    lat: campus.lat,
    lng: campus.lng,
  })),
);

/** 카카오맵 길찾기 (도착지가 채워진 상태로 열린다) */
export const kakaoDirectionsUrl = (title: string, lat: number, lng: number) =>
  `https://map.kakao.com/link/to/${encodeURIComponent(title)},${lat},${lng}`;
