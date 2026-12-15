# 그루(grew) 웹사이트

한국 교회 개척 지원 단체 그루(grew)의 소개 사이트입니다. Next.js(App Router), Tailwind CSS, Sanity CMS로 만들었습니다.

## 실행

pnpm을 사용합니다(버전은 `package.json`의 `packageManager`).

```bash
pnpm install
cp .env.example .env.local   # 값 채우기
pnpm dev                     # http://localhost:3000
```

| 명령             | 하는 일                                            |
| ---------------- | -------------------------------------------------- |
| `pnpm dev`       | 개발 서버                                          |
| `pnpm build`     | 프로덕션 빌드                                      |
| `pnpm typecheck` | 경로 타입 생성 후 타입 검사                        |
| `pnpm lint`      | ESLint (경고도 실패로 처리)                        |
| `pnpm format`    | Prettier로 포맷                                    |
| `pnpm check`     | typecheck, lint, format:check, build를 차례로 실행 |

커밋하기 전에 `pnpm check`를 돌려 주세요. 커밋 훅은 스테이징한 파일에만 ESLint와 Prettier를 적용합니다.

## 환경 변수

`.env.example`에 이름이 있습니다. 값은 `.env.local`(로컬)과 배포 환경에 넣습니다.

- `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`: Sanity 프로젝트. 없으면 빌드가 실패합니다.
- `NEXT_PUBLIC_KAKAO_JAVASCRIPT_APP_KEY`: 교회 찾기 페이지의 카카오맵.

## 폴더 구조

```
app/(site)/            사이트 페이지 (라우트 = 폴더 경로)
app/(studio)/studio/   Sanity Studio (/studio)
components/layout/     내비게이션, 푸터, 페이지 머리
components/features/   페이지별 섹션 (main, about, ministry, locations, board)
components/ui/         여러 페이지에서 쓰는 조각 (버튼, 탭, 등장 애니메이션 motion.tsx 등)
components/providers/  전역 Provider
lib/site.ts            메뉴, 연락처, 계좌 등 사이트 전역 값
lib/sanity/            Sanity 클라이언트, 조회 쿼리, 결과 타입
sanity/schemaTypes/    Sanity 스키마 (게시글, 카테고리, 본문)
public/                이미지, 영상
```

import는 `index.ts` 묶음 없이 파일 경로로 직접 합니다(예: `@/components/ui/button`).

## 자주 고치는 것

- **메뉴, 연락처, 주소, 후원 계좌, 외부 링크**: `lib/site.ts`. 내부 경로는 타입으로 검사되므로, 없는 페이지 주소를 적으면 `pnpm typecheck`가 실패합니다.
- **게시판 글(목회 칼럼, 논문 및 자료)**: 사이트의 `/studio`에서 Sanity Studio로 작성합니다. 고친 내용은 1분 안에 반영됩니다.
- **게시판 카테고리 추가**: Sanity에 카테고리를 만들고, `components/features/board/categories.ts`와 `lib/site.ts`의 메뉴에도 추가합니다.
