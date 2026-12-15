/**
 * 환경 변수 검증의 단일 출처.
 *
 * - `NEXT_PUBLIC_*` 값은 클라이언트 번들(스튜디오)에 문자열로 치환되도록
 *   반드시 `process.env.NEXT_PUBLIC_X` 형태로 직접 읽는다(구조 분해, 동적 키 금지).
 * - Next 밖(Sanity CLI)에서도 import할 수 있게 Next 전용 모듈을 쓰지 않는다.
 */

function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `환경 변수 ${name}이(가) 설정되지 않았습니다. .env.local 또는 배포 환경 변수를 확인하세요.`,
    );
  }
  return value;
}

interface SanityEnv {
  projectId: string;
  dataset: string;
}

/** Sanity 프로젝트 설정. 값이 없으면 빠진 변수 이름을 담은 오류를 던진다. */
export function getSanityEnv(): SanityEnv {
  return {
    projectId: requireEnv(
      "NEXT_PUBLIC_SANITY_PROJECT_ID",
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    ),
    dataset: requireEnv(
      "NEXT_PUBLIC_SANITY_DATASET",
      process.env.NEXT_PUBLIC_SANITY_DATASET,
    ),
  };
}
