"use client";

import { MotionConfig } from "framer-motion";

/** OS의 "동작 줄이기" 설정을 따른다. transform 계열 이동은 끄고 opacity 전환은 유지한다. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
