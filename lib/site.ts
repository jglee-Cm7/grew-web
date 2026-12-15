import type { Route } from "next";
import type { BoardCategorySlug } from "@/components/features/board/categories";

/**
 * 사이트 전역 값의 단일 출처.
 * 내비게이션, 푸터, 후원 페이지에 흩어져 있던 값을 그대로 옮겨 왔다.
 */
export const siteConfig = {
  name: "그루Grew",
  url: "https://grew.or.kr",
  email: "ekkang@grew.or.kr",
  phone: "02-6925-2536",
  address: "서울시 영등포구 경인로 71길 70 영등포 벽산디지털밸리 208호",
  organization: {
    legalName: "(사)법인 그루",
    representative: "이정규",
    businessNumber: "214-82-80991",
  },
  bankAccount: {
    bank: "국민은행",
    number: "030301-04-203353",
    holder: "그루",
  },
  links: {
    /** 물질 후원하기 (결제 페이지) */
    donate: "https://pay.ongi.site/qr/Meyme144EzA1KHdg",
    /** 사역 후원하기 (구글 폼) */
    volunteerForm:
      "https://docs.google.com/forms/d/1WJ3JwxnakQSAF51ZUXE3LYrLADzBVwxRmxSTcAScwuA",
    /** 푸터 SNS: 현재 값은 기본 주소이며 실제 채널 주소가 아님 */
    youtube: "https://youtube.com",
    instagram: "https://instagram.com",
  },
} as const;

/**
 * 내부 경로. 없는 경로를 적으면 타입 검사(`pnpm typecheck`)에서 실패한다.
 * Next의 `Route`는 동적 경로를 포함하지 않아 게시판 목록 경로는 따로 적는다.
 */
export type InternalHref = Route | `/board/${BoardCategorySlug}`;

/** 외부 주소 (메뉴의 문의하기 mailto 등). `<a>`로 렌더된다. */
export type ExternalHref = `mailto:${string}` | `https://${string}`;

export type NavLink = { label: string; href: InternalHref };

export type NavItem =
  /** 단일 링크 (교회 찾기, 문의하기 mailto) */
  | { label: string; href: InternalHref | ExternalHref; children?: undefined }
  /** 하위 메뉴가 있는 그룹 */
  | { label: string; href?: undefined; children: NavLink[] };

export const navItems: NavItem[] = [
  {
    label: "그루 소개",
    children: [
      { label: "우리의 비전", href: "/about/vision" },
      { label: "섬기는 사람들", href: "/about/team" },
    ],
  },
  {
    label: "그루 사역",
    children: [
      { label: "교회 개척 지원", href: "/ministry/church-planting" },
      { label: "개척자들을 위해", href: "/ministry/for-planters" },
    ],
  },
  {
    label: "자료실",
    children: [
      { label: "목회 칼럼", href: "/board/column" },
      { label: "논문 및 자료", href: "/board/research" },
    ],
  },
  { label: "교회 찾기", href: "/locations" },
  { label: "문의하기", href: `mailto:${siteConfig.email}` },
];
