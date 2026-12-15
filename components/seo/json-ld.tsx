import { siteConfig } from "@/lib/site";

type JsonLdData = Record<string, unknown>;

/**
 * 검색 엔진용 구조화 데이터(schema.org JSON-LD).
 * 본문 문자열에 `</script>`가 들어 있어도 태그가 끝나지 않도록 `<`를 이스케이프한다.
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

/** 홈에 싣는 기관과 웹사이트 정보. 다른 구조화 데이터는 @id로 이 기관을 가리킨다. */
export const organizationJsonLd: JsonLdData[] = [
  {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": ORGANIZATION_ID,
    name: "그루",
    // 붙여 쓴 표기로 검색해도 같은 기관으로 인식되게 함께 적는다.
    alternateName: [
      "그루 Grew",
      "그루Grew",
      "Grew",
      siteConfig.organization.legalName,
    ],
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo/logo-img-name-text.svg`,
    description: siteConfig.description,
    slogan: "Church Planting for Cities",
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "경인로 71길 70 영등포 벽산디지털밸리 208호",
      addressLocality: "영등포구",
      addressRegion: "서울특별시",
      addressCountry: "KR",
    },
    sameAs: [siteConfig.links.youtube],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "ko-KR",
    publisher: { "@id": ORGANIZATION_ID },
  },
];

/** 게시글의 publisher처럼 다른 페이지에서 기관을 가리킬 때 쓴다. @id만으로는 다른 페이지에서 풀리지 않아 이름과 로고를 함께 적는다. */
export const organizationRef = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "그루",
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo/logo-img-name-text.svg`,
};
