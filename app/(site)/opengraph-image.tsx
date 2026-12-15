import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// 공유 미리보기 기본 이미지: 흰 배경 가운데에 기존 로고(public/logo)만 놓는다.
export const alt = "그루 Grew";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 원본 로고 SVG의 비율 170 x 223
const LOGO_HEIGHT = 400;
const LOGO_WIDTH = Math.round((LOGO_HEIGHT * 170) / 223);

export default async function OpengraphImage() {
  const svg = await readFile(
    join(process.cwd(), "public/logo/logo-img-name-text.svg"),
  );
  const logoSrc = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
      }}
    >
      <img src={logoSrc} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" />
    </div>,
    size,
  );
}
